param(
    [string]$ScriptsDirectory = (Join-Path $PSScriptRoot "scripts")
)

$ErrorActionPreference = "Stop"
$repoRoot = (Resolve-Path (Join-Path $PSScriptRoot "..\..")).Path
$audioDirectory = Join-Path $repoRoot "frontend\public\assets\course-videos\animated\audio"
New-Item -ItemType Directory -Force -Path $audioDirectory | Out-Null

$voice = New-Object -ComObject SAPI.SpVoice
$spanishVoice = @($voice.GetVoices()) | Where-Object {
    $_.GetDescription() -like "*Sabina*"
} | Select-Object -First 1

if (-not $spanishVoice) {
    throw "No se encontró la voz en español Microsoft Sabina Desktop."
}

$voice.Voice = $spanishVoice
$voice.Rate = -4
$voice.Volume = 100

$scriptFiles = Get-ChildItem -LiteralPath $ScriptsDirectory -Filter "*.json" | Sort-Object Name
foreach ($scriptFile in $scriptFiles) {
    $videos = Get-Content -LiteralPath $scriptFile.FullName -Raw -Encoding UTF8 | ConvertFrom-Json
    foreach ($video in $videos) {
        for ($index = 0; $index -lt $video.chapters.Count; $index++) {
            $number = ($index + 1).ToString("00")
            $outputPath = Join-Path $audioDirectory "$($video.slug)-$number.wav"
            $stream = New-Object -ComObject SAPI.SpFileStream

            try {
                $stream.Open($outputPath, 3, $false)
                $voice.AudioOutputStream = $stream
                [void]$voice.Speak([string]$video.chapters[$index].narration)
            }
            finally {
                $stream.Close()
                [void][Runtime.InteropServices.Marshal]::ReleaseComObject($stream)
            }
        }
    }
}

[void][Runtime.InteropServices.Marshal]::ReleaseComObject($voice)
Write-Host "Narraciones animadas creadas en $audioDirectory"
