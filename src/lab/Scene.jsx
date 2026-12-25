import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import * as shapes from "./shapes.js";
import { STOPS, layout, pathCurve, parkT } from "./stops.js";

const INK = new THREE.Color("#d6dde8");
const ACCENT = new THREE.Color("#ffb23f");
const BG = "#05070a";

const damp = (dt, lambda) => 1 - Math.exp(-lambda * dt);

// ── Point sculptures ──────────────────────────────────────────

const pointVert = /* glsl */ `
  uniform float uTime;
  uniform float uProgress;
  uniform float uSize;
  uniform float uPx;
  uniform float uFocus;
  attribute vec3 aStart;
  attribute float aRand;
  attribute float aMode;
  varying float vAlpha;
  varying float vHi;
  varying float vFog;
  void main() {
    float d = clamp((uProgress - aRand * 0.35) / 0.65, 0.0, 1.0);
    float e = d * d * (3.0 - 2.0 * d);
    vec3 p = mix(aStart, position, e);
    p += 0.012 * vec3(sin(uTime * 1.3 + aRand * 40.0), cos(uTime * 1.1 + aRand * 30.0), sin(uTime * 0.9 + aRand * 20.0));
    float a = 1.0;
    float hi = 0.0;
    if (aMode > 0.5 && aMode < 1.5) {
      float k = fract(uTime * 0.1 + aRand);
      p.y += k * 1.4 * e;
      p.xz *= 1.0 + k * 0.3 * e;
      a = (1.0 - k) * 0.6;
    } else if (aMode > 1.5 && aMode < 2.5) {
      float ang = atan(p.z, p.x);
      float sweep = mod(uTime * 1.8, 6.2831853);
      float diff = mod(sweep - ang + 6.2831853, 6.2831853);
      float lit = exp(-diff * 1.4);
      a = 0.1 + lit * 0.9;
      hi = lit;
    } else if (aMode > 2.5 && aMode < 3.5) {
      hi = 1.0;
    } else if (aMode > 3.5) {
      a = 0.4;
    }
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPx * (0.55 + aRand * 0.9) * (1.0 + hi * 0.35) / -mv.z;
    vAlpha = a * mix(0.2, 0.8, uFocus);
    vHi = hi;
    vFog = smoothstep(18.0, 52.0, -mv.z);
  }
`;

const pointFrag = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uHi;
  varying float vAlpha;
  varying float vHi;
  varying float vFog;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float s = smoothstep(0.5, 0.05, d);
    float a = s * vAlpha * (1.0 - vFog);
    if (a < 0.01) discard;
    gl_FragColor = vec4(mix(uColor, uHi, vHi), a);
  }
`;

function usePointGeometry(data, spread = 5) {
  return useMemo(() => {
    if (!data) return null;
    const n = data.mode.length;
    const start = new Float32Array(n * 3);
    const rand = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      // Start as a loose cloud around the sculpture.
      const u = Math.random() * 2 - 1;
      const a = Math.random() * Math.PI * 2;
      const r = spread * Math.cbrt(Math.random());
      const s = Math.sqrt(1 - u * u);
      start[i * 3] = Math.cos(a) * s * r;
      start[i * 3 + 1] = 1.8 + u * r * 0.7;
      start[i * 3 + 2] = Math.sin(a) * s * r;
      rand[i] = Math.random();
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(data.pos, 3));
    g.setAttribute("aStart", new THREE.BufferAttribute(start, 3));
    g.setAttribute("aRand", new THREE.BufferAttribute(rand, 1));
    g.setAttribute("aMode", new THREE.BufferAttribute(data.mode, 1));
    g.computeBoundingSphere();
    return g;
  }, [data, spread]);
}

function PointCloud({ data, focus, entered, size = 52, spin = 0, sway = 0, delay = 0, instant }) {
  const geo = usePointGeometry(data);
  const group = useRef();
  const gl = useThree((s) => s.gl);
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: pointVert,
        fragmentShader: pointFrag,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uProgress: { value: 0 },
          uSize: { value: size },
          uPx: { value: gl.getPixelRatio() },
          uFocus: { value: 0 },
          uColor: { value: INK },
          uHi: { value: ACCENT },
        },
      }),
    [gl, size]
  );
  const since = useRef(null);
  useEffect(() => () => geo?.dispose(), [geo]);
  useEffect(() => () => mat.dispose(), [mat]);

  useFrame((state, dt) => {
    const u = mat.uniforms;
    u.uTime.value = state.clock.elapsedTime;
    u.uPx.value = state.gl.getPixelRatio();
    if (entered && since.current === null) since.current = state.clock.elapsedTime;
    const t = since.current === null ? 0 : state.clock.elapsedTime - since.current - delay;
    u.uProgress.value = instant && entered ? 1 : THREE.MathUtils.clamp(t / 2.4, 0, 1);
    u.uFocus.value += ((focus ? 1 : 0) - u.uFocus.value) * damp(dt, 3);
    if (group.current) {
      if (spin) group.current.rotation.y += dt * spin;
      if (sway) group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.35) * sway;
    }
  });
  if (!geo) return null;
  return (
    <group ref={group}>
      <points geometry={geo} material={mat} frustumCulled={false} />
    </group>
  );
}

// ── Floor ─────────────────────────────────────────────────────

const floorVert = /* glsl */ `
  varying vec3 vW;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vW = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`;
const floorFrag = /* glsl */ `
  uniform vec3 uSpots[6];
  uniform vec3 uCam;
  uniform float uActive;
  varying vec3 vW;
  float grid(vec2 p, float s) {
    vec2 q = p / s;
    vec2 g = abs(fract(q - 0.5) - 0.5) / fwidth(q);
    return 1.0 - min(min(g.x, g.y), 1.0);
  }
  void main() {
    vec3 col = vec3(0.022, 0.027, 0.036);
    col += vec3(0.55, 0.62, 0.75) * (grid(vW.xz, 1.0) * 0.045 + grid(vW.xz, 5.0) * 0.075);
    float glow = 0.0;
    for (int i = 0; i < 6; i++) {
      float d = length(vW.xz - uSpots[i].xz);
      float k = float(i) == uActive ? 1.0 : 0.45;
      glow += exp(-d * d * 0.09) * k;
    }
    col += vec3(1.0, 0.78, 0.45) * glow * 0.055;
    float fog = smoothstep(16.0, 52.0, length(vW.xz - uCam.xz));
    col = mix(col, vec3(0.0196, 0.0275, 0.039), fog);
    gl_FragColor = vec4(col, 1.0);
  }
`;

function Floor({ spots, active }) {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: floorVert,
        fragmentShader: floorFrag,
        uniforms: {
          uSpots: { value: spots.map((s) => s.at) },
          uCam: { value: new THREE.Vector3() },
          uActive: { value: 0 },
        },
      }),
    [spots]
  );
  useEffect(() => () => mat.dispose(), [mat]);
  useFrame(({ camera }) => {
    mat.uniforms.uCam.value.copy(camera.position);
    mat.uniforms.uActive.value = active;
  });
  return (
    <mesh rotation-x={-Math.PI / 2} position={[0, 0, -18]} material={mat}>
      <planeGeometry args={[160, 160]} />
    </mesh>
  );
}

// ── Pedestal and light beam ──────────────────────────────────

const beamFrag = /* glsl */ `
  uniform float uFocus;
  varying vec2 vUv;
  void main() {
    float a = pow(vUv.y, 2.0) * (1.0 - smoothstep(0.85, 1.0, vUv.y)) * mix(0.015, 0.05, uFocus);
    gl_FragColor = vec4(1.0, 0.86, 0.62, a);
  }
`;
const beamVert = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`;

function Pedestal({ focus }) {
  const ring = useRef();
  const beam = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: beamVert,
        fragmentShader: beamFrag,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        uniforms: { uFocus: { value: 0 } },
      }),
    []
  );
  useEffect(() => () => beam.dispose(), [beam]);
  useFrame((_, dt) => {
    const k = damp(dt, 3);
    beam.uniforms.uFocus.value += ((focus ? 1 : 0) - beam.uniforms.uFocus.value) * k;
    if (ring.current) ring.current.material.opacity += ((focus ? 0.95 : 0.35) - ring.current.material.opacity) * k;
  });
  return (
    <group>
      <mesh position={[0, 0.13, 0]}>
        <cylinderGeometry args={[2.0, 2.1, 0.26, 64]} />
        <meshStandardMaterial color="#0d1117" roughness={0.55} metalness={0.4} />
      </mesh>
      <mesh ref={ring} position={[0, 0.265, 0]} rotation-x={-Math.PI / 2}>
        <ringGeometry args={[1.9, 1.95, 96]} />
        <meshBasicMaterial color={ACCENT} transparent opacity={0.35} />
      </mesh>
      <mesh position={[0, 4.6, 0]} material={beam}>
        <cylinderGeometry args={[0.5, 2.0, 8.6, 48, 1, true]} />
      </mesh>
    </group>
  );
}

// ── Stations ──────────────────────────────────────────────────

const SHAPE_STYLE = {
  pinAndRoute: { spin: 0.18 },
  database: { spin: 0.12 },
  candles: { sway: 0.45 },
  robot: { sway: 0.5 },
  globe: { spin: 0.1 },
};

function Station({ stop, spot, index, active, entered, onSelect, instant }) {
  const data = useMemo(() => shapes[stop.shape](), [stop.shape]);
  const [hover, setHover] = useState(false);
  const focus = active === index || hover;
  useEffect(() => {
    document.body.style.cursor = hover ? "pointer" : "";
    return () => {
      document.body.style.cursor = "";
    };
  }, [hover]);
  return (
    <group position={spot.at} rotation-y={stop.face}>
      <Pedestal focus={focus} />
      <group position={[0, 0.25, 0]}>
        <PointCloud data={data} focus={focus} entered={entered} delay={0.2 + index * 0.12} instant={instant} {...SHAPE_STYLE[stop.shape]} />
      </group>
      {/* Invisible hit area, so the sculpture can be clicked. */}
      <mesh
        position={[0, 2, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(index);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHover(true);
        }}
        onPointerOut={() => setHover(false)}
      >
        <cylinderGeometry args={[2, 2, 4, 16]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  );
}

// ── The robot that drives between stations ───────────────────

function Robot({ curve, target, instant }) {
  const g = useRef();
  const wheels = useRef([]);
  const lidar = useRef();
  const t = useRef(0);
  const yaw = useRef(0);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  const tan = useMemo(() => new THREE.Vector3(), []);
  useFrame((state, dt) => {
    const prev = t.current;
    t.current = instant ? target : prev + (target - prev) * damp(dt, 1.4);
    const moved = t.current - prev;
    curve.getPoint(t.current, tmp);
    curve.getTangent(Math.min(Math.max(t.current, 0.001), 0.999), tan);
    if (moved < 0) tan.negate();
    if (Math.abs(moved) > 1e-5) {
      const want = Math.atan2(tan.x, tan.z);
      let d = want - yaw.current;
      d = Math.atan2(Math.sin(d), Math.cos(d));
      yaw.current += d * damp(dt, 8);
    }
    if (g.current) {
      g.current.position.set(tmp.x, 0, tmp.z);
      g.current.rotation.y = yaw.current;
    }
    const spin = (Math.abs(moved) * curve.getLength()) / 0.18;
    wheels.current.forEach((w) => w && (w.rotation.x += spin));
    if (lidar.current) lidar.current.rotation.y = state.clock.elapsedTime * 4;
  });
  return (
    <group ref={g}>
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.42, 0.42, 0.22, 40]} />
        <meshStandardMaterial color="#1a1f27" roughness={0.45} metalness={0.5} />
      </mesh>
      <mesh position={[0, 0.48, 0]}>
        <cylinderGeometry args={[0.38, 0.38, 0.04, 40]} />
        <meshStandardMaterial color="#232a35" roughness={0.5} metalness={0.4} />
      </mesh>
      {[-1, 1].map((s, i) => (
        <mesh key={s} ref={(el) => (wheels.current[i] = el)} position={[s * 0.45, 0.17, 0]} rotation-z={Math.PI / 2}>
          <cylinderGeometry args={[0.17, 0.17, 0.08, 24]} />
          <meshStandardMaterial color="#0b0d10" roughness={0.9} />
        </mesh>
      ))}
      <group ref={lidar} position={[0, 0.6, -0.05]}>
        <mesh>
          <cylinderGeometry args={[0.11, 0.11, 0.12, 24]} />
          <meshStandardMaterial color="#2b323d" roughness={0.4} metalness={0.6} />
        </mesh>
        <mesh position={[0, 0, 0.105]}>
          <boxGeometry args={[0.06, 0.03, 0.02]} />
          <meshBasicMaterial color={ACCENT} />
        </mesh>
      </group>
      <mesh position={[0, 0.32, 0.425]}>
        <boxGeometry args={[0.18, 0.04, 0.02]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0, 0.425, 0]} rotation-x={-Math.PI / 2}>
        <ringGeometry args={[0.38, 0.42, 48]} />
        <meshBasicMaterial color={ACCENT} transparent opacity={0.8} />
      </mesh>
      <pointLight position={[0, 0.7, 0.6]} intensity={2} distance={4} decay={2} color="#ffe2b0" />
    </group>
  );
}

// The planned path, drawn as a dotted line on the floor.
function PathDots({ curve }) {
  const geo = useMemo(() => {
    const pts = curve.getSpacedPoints(520);
    const arr = new Float32Array(pts.length * 3);
    pts.forEach((p, i) => {
      arr[i * 3] = p.x;
      arr[i * 3 + 1] = 0.03;
      arr[i * 3 + 2] = p.z;
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return g;
  }, [curve]);
  useEffect(() => () => geo.dispose(), [geo]);
  return (
    <points geometry={geo}>
      <pointsMaterial color={ACCENT} size={0.07} transparent opacity={0.45} depthWrite={false} />
    </points>
  );
}

function Dust() {
  const ref = useRef();
  const geo = useMemo(() => {
    const n = 1400;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 44;
      arr[i * 3 + 1] = Math.random() * 10;
      arr[i * 3 + 2] = 14 - Math.random() * 70;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return g;
  }, []);
  useEffect(() => () => geo.dispose(), [geo]);
  useFrame((s) => {
    if (ref.current) ref.current.position.y = Math.sin(s.clock.elapsedTime * 0.15) * 0.4;
  });
  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial color="#9aa6b8" size={0.035} transparent opacity={0.35} depthWrite={false} />
    </points>
  );
}

// ── Camera ────────────────────────────────────────────────────

function CameraRig({ spots, active, entered, instant }) {
  const { camera, pointer } = useThree();
  const look = useRef(new THREE.Vector3(0, 2, -10));
  const pos = useRef(new THREE.Vector3(0, 9, 26));
  const tmp = useMemo(() => new THREE.Vector3(), []);
  const right = useMemo(() => new THREE.Vector3(), []);
  useFrame((_, dt) => {
    const s = entered ? spots[active] : null;
    const tc = s ? s.cam : tmp.set(0, 9, 26);
    const tl = s ? s.look : new THREE.Vector3(0, 2, -10);
    const k = instant ? 1 : damp(dt, 1.6);
    pos.current.lerp(tc, k);
    look.current.lerp(tl, k);
    camera.position.copy(pos.current);
    // A little parallax from the pointer.
    if (!instant) {
      right.set(1, 0, 0).applyQuaternion(camera.quaternion);
      camera.position.addScaledVector(right, pointer.x * 0.35);
      camera.position.y += pointer.y * 0.2;
    }
    camera.lookAt(look.current);
  });
  return null;
}

export default function Scene({ active, entered, shift, onSelect, onReady, instant }) {
  const spots = useMemo(() => layout(shift), [shift]);
  const curve = useMemo(() => pathCurve(spots), [spots]);
  const frames = useRef(0);
  useFrame(() => {
    if (frames.current < 3 && ++frames.current === 3) onReady?.();
  });
  return (
    <>
      <color attach="background" args={[BG]} />
      <fog attach="fog" args={[BG, 18, 52]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[6, 12, 8]} intensity={0.9} color="#cdd6e4" />
      <hemisphereLight args={["#1b2230", "#05070a", 0.6]} />

      <CameraRig spots={spots} active={active} entered={entered} instant={instant} />
      <Floor spots={spots} active={active} />
      <PathDots curve={curve} />
      <Dust />
      {STOPS.map((stop, i) =>
        i === 0 ? null : (
          <Station
            key={stop.id}
            stop={stop}
            spot={spots[i]}
            index={i}
            active={active}
            entered={entered}
            onSelect={onSelect}
            instant={instant}
          />
        )
      )}
      <Robot curve={curve} target={parkT(active)} instant={instant} />
    </>
  );
}
