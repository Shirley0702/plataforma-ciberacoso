param(
    [string]$ManifestPath = (Join-Path $PSScriptRoot "manifest.json")
)

$ErrorActionPreference = "Stop"
$repoRoot = (Resolve-Path (Join-Path $PSScriptRoot "..\..")).Path
$manifest = Get-Content -LiteralPath $ManifestPath -Raw -Encoding UTF8 | ConvertFrom-Json
$audioDirectory = Join-Path $repoRoot "frontend\public\assets\course-videos\audio"
New-Item -ItemType Directory -Force -Path $audioDirectory | Out-Null

$voice = New-Object -ComObject SAPI.SpVoice
$spanishVoice = @($voice.GetVoices()) | Where-Object {
    $_.GetDescription() -like "*Sabina*"
} | Select-Object -First 1

if (-not $spanishVoice) {
    throw "No se encontró la voz en español Microsoft Sabina Desktop."
}

$voice.Voice = $spanishVoice
$voice.Rate = -1
$voice.Volume = 100

foreach ($video in $manifest.videos) {
    for ($index = 0; $index -lt $video.segments.Count; $index++) {
        $number = ($index + 1).ToString("00")
        $outputPath = Join-Path $audioDirectory "$($video.slug)-$number.wav"
        $stream = New-Object -ComObject SAPI.SpFileStream

        try {
            $stream.Open($outputPath, 3, $false)
            $voice.AudioOutputStream = $stream
            [void]$voice.Speak([string]$video.segments[$index].narration)
        }
        finally {
            $stream.Close()
            [void][Runtime.InteropServices.Marshal]::ReleaseComObject($stream)
        }
    }
}

[void][Runtime.InteropServices.Marshal]::ReleaseComObject($voice)
Write-Host "Narraciones creadas en $audioDirectory"
