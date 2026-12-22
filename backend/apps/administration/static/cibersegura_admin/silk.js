/* Fondo de luz «Cristal», compartido por el acceso y el panel de administración. */
(() => {
  'use strict'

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

  window.createSilk = (canvas, isDark) => {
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
})()
