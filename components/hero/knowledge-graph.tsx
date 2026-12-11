"use client"

import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { useEffect, useMemo, useRef } from "react"
import * as THREE from "three"

const NODE_COUNT = 150
const NEIGHBORS = 3
const PULSE_COUNT = 22
const RADIUS = 2.25

const CYAN = new THREE.Color("#06b6d4")
const INDIGO = new THREE.Color("#6366f1")
const WHITE = new THREE.Color("#e0f7fb")

const pointVertex = /* glsl */ `
  attribute float aSize;
  attribute vec3 aColor;
  uniform float uTime;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    float twinkle = 0.8 + 0.2 * sin(uTime * 1.4 + position.x * 5.0 + position.y * 3.0);
    gl_PointSize = aSize * uPixelRatio * twinkle * (11.0 / -mv.z);
    vColor = aColor;
    vAlpha = smoothstep(10.5, 5.0, -mv.z);
  }
`

const pointFragment = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float core = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(vColor, core * core * vAlpha);
  }
`

function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function buildGraph() {
  // Seeded so server/client and every reload produce the same shape.
  const rand = mulberry32(7)
  const positions = new Float32Array(NODE_COUNT * 3)
  const colors = new Float32Array(NODE_COUNT * 3)
  const sizes = new Float32Array(NODE_COUNT)
  const golden = Math.PI * (3 - Math.sqrt(5))

  for (let i = 0; i < NODE_COUNT; i++) {
    const y = 1 - (i / (NODE_COUNT - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const theta = golden * i
    const jitter = RADIUS * (0.78 + rand() * 0.32)
    positions.set([Math.cos(theta) * r * jitter, y * jitter, Math.sin(theta) * r * jitter], i * 3)

    const c = CYAN.clone().lerp(INDIGO, (y + 1) / 2 + (rand() - 0.5) * 0.3)
    colors.set([c.r, c.g, c.b], i * 3)
    sizes[i] = rand() < 0.08 ? 9 : 3 + rand() * 3
  }

  const adjacency: number[][] = Array.from({ length: NODE_COUNT }, () => [])
  const edgeKeys = new Set<string>()
  const v = (i: number) => new THREE.Vector3().fromArray(positions, i * 3)

  for (let i = 0; i < NODE_COUNT; i++) {
    const a = v(i)
    const nearest = Array.from({ length: NODE_COUNT }, (_, j) => j)
      .filter((j) => j !== i)
      .sort((x, y) => a.distanceToSquared(v(x)) - a.distanceToSquared(v(y)))
      .slice(0, NEIGHBORS)
    for (const j of nearest) {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`
      if (edgeKeys.has(key)) continue
      edgeKeys.add(key)
      adjacency[i].push(j)
      adjacency[j].push(i)
    }
  }

  const edgePositions = new Float32Array(edgeKeys.size * 6)
  const edgeColors = new Float32Array(edgeKeys.size * 6)
  let e = 0
  for (const key of edgeKeys) {
    const [i, j] = key.split("-").map(Number)
    edgePositions.set(positions.subarray(i * 3, i * 3 + 3), e * 6)
    edgePositions.set(positions.subarray(j * 3, j * 3 + 3), e * 6 + 3)
    edgeColors.set(colors.subarray(i * 3, i * 3 + 3), e * 6)
    edgeColors.set(colors.subarray(j * 3, j * 3 + 3), e * 6 + 3)
    e++
  }

  const nodes = new THREE.BufferGeometry()
  nodes.setAttribute("position", new THREE.BufferAttribute(positions, 3))
  nodes.setAttribute("aColor", new THREE.BufferAttribute(colors, 3))
  nodes.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1))

  const edges = new THREE.BufferGeometry()
  edges.setAttribute("position", new THREE.BufferAttribute(edgePositions, 3))
  edges.setAttribute("color", new THREE.BufferAttribute(edgeColors, 3))

  return { positions, adjacency, nodes, edges, rand }
}

function createPointMaterial(pixelRatio: number) {
  return new THREE.ShaderMaterial({
    vertexShader: pointVertex,
    fragmentShader: pointFragment,
    uniforms: { uTime: { value: 0 }, uPixelRatio: { value: pixelRatio } },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  })
}

type Pulse = { from: number; to: number; t: number; speed: number }

function Graph({ pointer }: { pointer: React.RefObject<{ x: number; y: number }> }) {
  const group = useRef<THREE.Group>(null)
  const core = useRef<THREE.Mesh>(null)
  const dpr = useThree((s) => s.viewport.dpr)

  const graph = useMemo(buildGraph, [])
  const nodeMaterial = useMemo(() => createPointMaterial(dpr), [dpr])
  const pulseMaterial = useMemo(() => createPointMaterial(dpr), [dpr])
  const edgeMaterial = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.24,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [],
  )

  const { pulses, pulseGeometry } = useMemo(() => {
    const { adjacency, rand } = graph
    const list: Pulse[] = Array.from({ length: PULSE_COUNT }, () => {
      const from = Math.floor(rand() * NODE_COUNT)
      const next = adjacency[from]
      return { from, to: next[Math.floor(rand() * next.length)], t: rand(), speed: 0.35 + rand() * 0.5 }
    })
    const geometry = new THREE.BufferGeometry()
    const colors = new Float32Array(PULSE_COUNT * 3)
    const sizes = new Float32Array(PULSE_COUNT)
    for (let i = 0; i < PULSE_COUNT; i++) {
      colors.set([WHITE.r, WHITE.g, WHITE.b], i * 3)
      sizes[i] = 7
    }
    geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(PULSE_COUNT * 3), 3))
    geometry.setAttribute("aColor", new THREE.BufferAttribute(colors, 3))
    geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1))
    return { pulses: list, pulseGeometry: geometry }
  }, [graph])

  useEffect(
    () => () => {
      graph.nodes.dispose()
      graph.edges.dispose()
      pulseGeometry.dispose()
      nodeMaterial.dispose()
      pulseMaterial.dispose()
      edgeMaterial.dispose()
    },
    [graph, pulseGeometry, nodeMaterial, pulseMaterial, edgeMaterial],
  )

  useFrame((state, delta) => {
    const dt = Math.min(delta, 1 / 30)
    const time = state.clock.elapsedTime
    nodeMaterial.uniforms.uTime.value = time
    pulseMaterial.uniforms.uTime.value = time

    const { positions, adjacency, rand } = graph
    const attr = pulseGeometry.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < pulses.length; i++) {
      const p = pulses[i]
      p.t += dt * p.speed
      if (p.t >= 1) {
        const next = adjacency[p.to].filter((n) => n !== p.from)
        const options = next.length ? next : adjacency[p.to]
        p.from = p.to
        p.to = options[Math.floor(rand() * options.length)]
        p.t = 0
      }
      const a = p.from * 3
      const b = p.to * 3
      attr.setXYZ(
        i,
        positions[a] + (positions[b] - positions[a]) * p.t,
        positions[a + 1] + (positions[b + 1] - positions[a + 1]) * p.t,
        positions[a + 2] + (positions[b + 2] - positions[a + 2]) * p.t,
      )
    }
    attr.needsUpdate = true

    if (group.current) {
      const target = pointer.current ?? { x: 0, y: 0 }
      group.current.rotation.y += dt * 0.06
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, target.y * 0.25, 2, dt)
      group.current.rotation.z = THREE.MathUtils.damp(group.current.rotation.z, -target.x * 0.12, 2, dt)
      group.current.position.y = Math.sin(time * 0.5) * 0.06
    }
    if (core.current) {
      core.current.rotation.y -= dt * 0.15
      core.current.rotation.x += dt * 0.05
    }
  })

  return (
    <group ref={group}>
      <lineSegments geometry={graph.edges} material={edgeMaterial} />
      <points geometry={graph.nodes} material={nodeMaterial} />
      <points geometry={pulseGeometry} material={pulseMaterial} />
      <mesh ref={core}>
        <icosahedronGeometry args={[0.85, 1]} />
        <meshBasicMaterial color={INDIGO} wireframe transparent opacity={0.14} />
      </mesh>
    </group>
  )
}

export default function KnowledgeGraph({ active, reduced }: { active: boolean; reduced: boolean }) {
  const pointer = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (reduced) return
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => window.removeEventListener("pointermove", onMove)
  }, [reduced])

  return (
    <Canvas
      camera={{ position: [0, 0, 7.2], fov: 45 }}
      dpr={[1, 1.75]}
      frameloop={active && !reduced ? "always" : "demand"}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-hidden
    >
      <Graph pointer={pointer} />
    </Canvas>
  )
}
