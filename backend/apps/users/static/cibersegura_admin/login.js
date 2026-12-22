/* CS-74 Acceso de administración «Cristal». El formulario funciona sin este archivo;
   aquí se añaden la validación en vivo, el mazo de tarjetas y el fondo de luz. */
(() => {
  'use strict'

  const root = document.documentElement
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  const darkScheme = matchMedia('(prefers-color-scheme: dark)')
  const isDark = () => root.dataset.theme === 'dark' || (root.dataset.theme !== 'light' && darkScheme.matches)

  // --- Formulario ---
  const form = document.getElementById('login-form')
  const username = document.getElementById('id_username')
  const password = document.getElementById('id_password')
  const reveal = document.querySelector('.reveal')
  const capsLock = document.getElementById('caps-lock')
  const submitText = document.querySelector('.submit-text')
  const messages = new Map([
    [username, 'Escribe tu nombre de usuario.'],
    [password, 'Escribe tu contraseña.'],
  ])

  const setError = (input, message) => {
    document.getElementById(input.getAttribute('aria-describedby').split(' ')[0]).textContent = message
    if (message) input.setAttribute('aria-invalid', 'true')
    else input.removeAttribute('aria-invalid')
  }
  const validate = (input) => {
    const value = input === password ? input.value : input.value.trim()
    setError(input, value ? '' : messages.get(input))
    return Boolean(value)
  }
  const markReady = () => username.parentElement.classList.toggle('is-ready', Boolean(username.value.trim()))
  const setSubmitting = (submitting) => {
    form.classList.toggle('is-submitting', submitting)
    submitText.textContent = submitting ? 'Verificando…' : 'Entrar al panel'
  }

  form.noValidate = true
  username.addEventListener('input', () => { setError(username, ''); markReady() })
  password.addEventListener('input', () => setError(password, ''))
  password.addEventListener('keyup', (event) => {
    const active = event.getModifierState && event.getModifierState('CapsLock')
    capsLock.textContent = active ? 'Bloq Mayús está activado' : ''
  })
  password.addEventListener('blur', () => { capsLock.textContent = '' })

  reveal.hidden = false
  reveal.addEventListener('click', () => {
    const show = password.type === 'password'
    password.type = show ? 'text' : 'password'
    reveal.setAttribute('aria-pressed', String(show))
    reveal.querySelector('use').setAttribute('href', show ? '#i-eye-off' : '#i-eye')
  })

  form.addEventListener('submit', (event) => {
    if (form.classList.contains('is-submitting')) { event.preventDefault(); return }
    const invalid = [username, password].filter((input) => !validate(input))
    if (invalid.length) {
      event.preventDefault()
      invalid[0].focus()
      return
    }
    password.type = 'password'
    setSubmitting(true)
  })
  // Al volver con el botón «Atrás» el navegador puede restaurar la página a medio enviar.
  addEventListener('pageshow', () => { setSubmitting(false); markReady() })

  // --- Mazo de tarjetas ---
  const STEP = 3200
  const cards = [...document.querySelectorAll('.card')]
  const dots = [...document.querySelectorAll('.dots i')]
  let front = 0

  const layout = (leaving) => {
    cards.forEach((card, index) => {
      const position = (index - front + cards.length) % cards.length
      card.classList.toggle('is-front', position === 0)
      card.classList.toggle('is-leaving', card === leaving)
      card.classList.toggle('is-hidden', position > 3)
      card.style.setProperty('--o', Math.min(position, 4))
    })
    dots.forEach((dot, index) => dot.classList.toggle('is-on', index === front))
  }
  const nextCard = () => {
    const leaving = cards[front]
    front = (front + 1) % cards.length
    layout(leaving)
    setTimeout(() => {
      // Vuelve al fondo de la pila sin que se vea el recorrido.
      leaving.classList.add('is-parked')
      leaving.classList.remove('is-leaving')
      void leaving.offsetWidth
      leaving.classList.remove('is-parked')
    }, 760)
  }

  const radar = document.querySelector('.radar-shape')
  const waves = [...document.querySelectorAll('.waves path')]
  const drawCharts = (time) => {
    if (cards[2].classList.contains('is-front')) {
      radar.setAttribute('points', [0, 1, 2, 3, 4].map((index) => {
        const angle = -Math.PI / 2 + (index * Math.PI * 2) / 5
        const radius = 58 * (.62 + .3 * Math.sin(time * 1.1 + index * 1.9))
        return `${(Math.cos(angle) * radius).toFixed(1)},${(Math.sin(angle) * radius).toFixed(1)}`
      }).join(' '))
    }
    if (time === 0 || cards[3].classList.contains('is-front')) {
      waves.forEach((path, index) => {
        let d = ''
        for (let x = 0; x <= 320; x += 8) {
          d += `${x ? 'L' : 'M'}${x} ${(38 + 22 * Math.sin(x * .026 + time * .9) * Math.cos(index * .38 + x * .009)).toFixed(1)}`
        }
        path.setAttribute('d', d)
      })
    }
  }

  // --- Fondo de luz (WebGL). Si no hay soporte, queda el degradado del CSS. ---
  const VERTEX = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'
  const FRAGMENT = `precision highp float;
uniform vec2 size; uniform float time, dark;
float fold(vec2 p){
  float a = sin(p.x*1.6 + time*.35 + sin(p.y*1.3 - time*.22)*1.4);
  float b = sin(p.y*2.1 - p.x*1.1 + time*.28 + a*1.3);
  return a*.55 + b*.45 + .22*sin((p.x+p.y)*3.2 + b*2. + time*.4);
}
void main(){
  vec2 uv = gl_FragCoord.xy/size;
  vec2 p = mat2(.82,-.57,.57,.82) * ((gl_FragCoord.xy-.5*size)/size.y*2.2);
  float e = .012, z = fold(p);
  vec2 slope = vec2(fold(p+vec2(e,0.))-z, fold(p+vec2(0.,e))-z)/e;
  vec3 normal = normalize(vec3(-slope*.55, 1.));
  vec3 light = normalize(vec3(cos(time*.3)*.6, .7, .75));
  float diffuse = max(dot(normal, light), 0.);
  float shine = pow(max(dot(reflect(-light, normal), vec3(0.,0.,1.)), 0.), 26.);
  float height = .5 + .5*z;
  vec3 deep = mix(vec3(.66,.53,.95), vec3(.055,.03,.11), dark);
  vec3 violet = mix(vec3(.90,.84,1.), vec3(.33,.12,.62), dark);
  vec3 cyan = mix(vec3(.62,.90,.97), vec3(.05,.50,.60), dark);
  vec3 color = mix(deep, violet, smoothstep(.15, .9, height*.6 + diffuse*.5));
  color = mix(color, cyan, smoothstep(.62, 1.15, height + uv.x*.35 - uv.y*.12)*.75);
  color = color*(.72 + .42*diffuse) + shine*mix(.30, .20, dark);
  color += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9,78.2)))*43758.5) - .5)*.012;
  gl_FragColor = vec4(color, 1.);
}`

  const createSilk = (canvas) => {
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' })
    if (!gl) return null
    const program = gl.createProgram()
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
      const shader = gl.createShader(type)
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      gl.attachShader(program, shader)
    }
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
    gl.useProgram(program)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const position = gl.getAttribLocation(program, 'a')
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
    const uniform = Object.fromEntries(['size', 'time', 'dark'].map((name) => [name, gl.getUniformLocation(program, name)]))
    return (time) => {
      if (gl.isContextLost()) return
      // La luz es difusa: a media resolución se ve igual y cuesta mucho menos.
      const width = Math.max(1, Math.round(canvas.clientWidth * .5))
      const height = Math.max(1, Math.round(canvas.clientHeight * .5))
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
        gl.viewport(0, 0, width, height)
      }
      gl.uniform2f(uniform.size, width, height)
      gl.uniform1f(uniform.time, time * 1.5 + 3)
      gl.uniform1f(uniform.dark, isDark() ? 1 : 0)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
  }

  const canvas = document.querySelector('.silk')
  const drawSilk = createSilk(canvas) || (() => {})
  canvas.addEventListener('webglcontextlost', () => { canvas.style.visibility = 'hidden' })

  // --- Reloj único: se detiene con el botón, con «reducir movimiento» o al ocultar la pestaña. ---
  const pause = document.querySelector('.pause')
  let paused = false
  let frame = 0
  let elapsed = 0
  let lastTick = 0
  let cardClock = 0
  let averageDelta = 0
  let silkMoves = true

  const draw = () => { if (silkMoves) drawSilk(elapsed); drawCharts(elapsed) }
  const tick = (now) => {
    frame = requestAnimationFrame(tick)
    if (now - lastTick < 30) return
    const delta = now - lastTick
    lastTick = now
    elapsed += Math.min(delta, 100) / 1000
    cardClock += delta
    // En equipos lentos el fondo se queda quieto para que escribir siga siendo fluido.
    averageDelta = averageDelta ? averageDelta * .95 + Math.min(delta, 400) * .05 : 33
    if (averageDelta > 90) silkMoves = false
    if (cardClock >= STEP) { cardClock = 0; nextCard() }
    draw()
  }
  const syncMotion = () => {
    cancelAnimationFrame(frame)
    frame = 0
    pause.hidden = reducedMotion.matches
    root.classList.toggle('is-paused', paused)
    pause.setAttribute('aria-label', paused ? 'Reanudar animación' : 'Pausar animación')
    if (paused || reducedMotion.matches || document.hidden) { draw(); return }
    lastTick = performance.now()
    frame = requestAnimationFrame(tick)
  }

  root.style.setProperty('--step', `${STEP}ms`)
  document.querySelector('.deck').classList.add('is-live')
  layout()
  draw()
  pause.addEventListener('click', () => { paused = !paused; syncMotion() })
  document.addEventListener('visibilitychange', syncMotion)
  reducedMotion.addEventListener('change', syncMotion)
  darkScheme.addEventListener('change', () => { drawSilk(elapsed) })
  addEventListener('resize', () => { if (!frame || !silkMoves) drawSilk(elapsed) })
  syncMotion()
})()
