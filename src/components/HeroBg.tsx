import { useEffect, useRef } from "react";

// 일러스트의 주황에서 뽑은 살구 계열만 아래에서 위로 흐른다
const PALETTE = [
  [255, 196, 158],
  [255, 221, 190],
  [255, 180, 140],
  [255, 231, 200],
  [255, 208, 180],
];
const SPEED = 0.16; // 초당 색 단계

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;
const FRAG = `
precision highp float;
uniform vec2 res;
uniform float t, phase, dark;
uniform vec3 pal[5];

vec3 col(float p){
  float i = floor(p), f = smoothstep(0.0, 1.0, fract(p));
  int a = int(mod(i, 5.0)), b = int(mod(i + 1.0, 5.0));
  vec3 ca = pal[0], cb = pal[0];
  for (int k = 0; k < 5; k++) { if (k == a) ca = pal[k]; if (k == b) cb = pal[k]; }
  return mix(ca, cb, f);
}

void main(){
  vec2 uv = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y) / res; // 왼쪽 위가 (0,0)
  float asp = res.x / res.y;
  vec3 base = mix(vec3(0.973, 0.969, 0.961), vec3(0.063, 0.059, 0.055), dark);
  vec3 shade = mix(vec3(0.937, 0.925, 0.914), vec3(0.110, 0.102, 0.094), dark);

  float wob = sin(uv.x * 3.1 + t * 0.35) * 0.05 + sin(uv.x * 6.3 - t * 0.22) * 0.02;
  vec3 c = col(phase + (uv.y + wob) * 1.9);
  c = mix(c, c * 0.46, dark);

  // 위쪽 전체와 가운데 아래로 색이 모인다
  float dx = (uv.x - 0.5) * min(asp, 1.6);
  float top = 1.0 - smoothstep(0.02, 0.62, uv.y);
  float bloom = exp(-(dx * dx * 5.0 + pow(uv.y - 0.55 - sin(t * 0.4) * 0.025, 2.0) * 11.0));
  float amt = clamp(top + bloom * 1.05, 0.0, 1.0);
  vec3 color = mix(base, c, amt);

  // 아래 양옆의 크고 흐린 원 두 개
  float r = max(0.72, asp * 0.43);
  float sway = sin(t * 0.3) * 0.02;
  float dl = length(vec2(uv.x * asp + 0.02 - sway, uv.y - (0.43 + r)));
  float dr = length(vec2((1.0 - uv.x) * asp + 0.02 + sway, uv.y - (0.43 + r)));
  float d = min(dl, dr) - r;
  float inside = 1.0 - smoothstep(-0.035, 0.045, d);
  vec3 ball = mix(base, shade, smoothstep(0.02, 0.32, -d));
  color = mix(color, ball, inside);
  // 원 가장자리의 옅은 빛
  color = mix(color, vec3(1.0), exp(-d * d * 110.0) * 0.5 * (1.0 - dark) * smoothstep(0.35, 0.6, uv.y));

  // 색 띠가 생기지 않을 만큼만 흔들어 준다
  color += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
  gl_FragColor = vec4(color, 1.0);
}`;

export default function HeroBg() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { antialias: false });
    if (!canvas || !gl) return; // WebGL이 없으면 CSS 배경이 보인다

    const program = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (name: string) => gl.getUniformLocation(program, name);
    const uRes = u("res"), uT = u("t"), uPhase = u("phase"), uDark = u("dark");
    gl.uniform3fv(u("pal"), PALETTE.flat().map((v) => v / 255));

    const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
    let raf = 0;
    let visible = true;
    const start = performance.now();

    const draw = (now: number) => {
      // 부드러운 그라데이션이라 절반 해상도로 그려도 차이가 없다
      const w = Math.round(canvas.clientWidth / 2);
      const h = Math.round(canvas.clientHeight / 2);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      const t = reduce ? 0 : (now - start) / 1000;
      const phase = t * SPEED;
      const dark = document.documentElement.dataset.theme === "dark" ? 1 : 0;
      gl.uniform2f(uRes, w, h);
      gl.uniform1f(uT, t);
      gl.uniform1f(uPhase, phase);
      gl.uniform1f(uDark, dark);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      if (visible && !reduce) raf = requestAnimationFrame(draw);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);
    const mo = new MutationObserver(() => requestAnimationFrame(draw));
    if (reduce) mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="h-bg" aria-hidden="true" />;
}
