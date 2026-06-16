'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, Environment } from '@react-three/drei'
import { Suspense, useMemo, useRef } from 'react'
import * as THREE from 'three'

/** Lemniscate (figure-eight / infinity) curve */
class InfinityCurve extends THREE.Curve<THREE.Vector3> {
  scale: number
  constructor(scale = 1) {
    super()
    this.scale = scale
  }
  getPoint(t: number, optionalTarget = new THREE.Vector3()) {
    const a = Math.PI * 2 * t
    const denom = 1 + Math.sin(a) * Math.sin(a)
    const x = (Math.cos(a) / denom) * this.scale
    const y = (Math.sin(a) * Math.cos(a) / denom) * this.scale
    const z = Math.sin(a * 2) * 0.18 * this.scale
    return optionalTarget.set(x, y, z)
  }
}

const STAGES = ['Plan', 'Code', 'Build', 'Test', 'Release', 'Deploy', 'Operate', 'Monitor']

function LoopTube() {
  const groupRef = useRef<THREE.Group>(null)
  const { pointer } = useThree()

  const geometry = useMemo(() => {
    const curve = new InfinityCurve(2.4)
    return new THREE.TubeGeometry(curve, 240, 0.16, 24, true)
  }, [])

  // Per-stage markers placed along the curve
  const markers = useMemo(() => {
    const curve = new InfinityCurve(2.4)
    const colors = ['#0a84ff', '#00c853', '#ff6b00']
    return STAGES.map((label, i) => {
      const t = i / STAGES.length
      const pos = curve.getPoint(t)
      return {
        label,
        position: [pos.x, pos.y, pos.z] as [number, number, number],
        color: colors[i % colors.length],
      }
    })
  }, [])

  const traveler = useRef<THREE.Mesh>(null)
  const curveRef = useMemo(() => new InfinityCurve(2.4), [])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (groupRef.current) {
      // gentle auto-rotation + mouse parallax
      groupRef.current.rotation.y = t * 0.25 + pointer.x * 0.6
      groupRef.current.rotation.x = pointer.y * -0.4 + Math.sin(t * 0.4) * 0.08
    }
    if (traveler.current) {
      const p = (t * 0.12) % 1
      const pos = curveRef.getPoint(p)
      traveler.current.position.set(pos.x, pos.y, pos.z)
    }
  })

  return (
    <group ref={groupRef}>
      <mesh geometry={geometry}>
        <meshStandardMaterial
          color="#0a84ff"
          emissive="#0a84ff"
          emissiveIntensity={0.35}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      {/* moving "build" traveling through the pipeline */}
      <mesh ref={traveler}>
        <sphereGeometry args={[0.26, 32, 32]} />
        <meshStandardMaterial
          color="#ff6b00"
          emissive="#ff6b00"
          emissiveIntensity={1.4}
          roughness={0.1}
          metalness={0.3}
        />
      </mesh>

      {/* stage nodes */}
      {markers.map((m, i) => (
        <mesh key={i} position={m.position}>
          <sphereGeometry args={[0.12, 24, 24]} />
          <meshStandardMaterial
            color={m.color}
            emissive={m.color}
            emissiveIntensity={0.9}
            roughness={0.15}
            metalness={0.4}
          />
        </mesh>
      ))}
    </group>
  )
}

function MagicRings() {
  const r1 = useRef<THREE.Mesh>(null)
  const r2 = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (r1.current) {
      r1.current.rotation.x = t * 0.3
      r1.current.rotation.y = t * 0.2
    }
    if (r2.current) {
      r2.current.rotation.x = -t * 0.22
      r2.current.rotation.z = t * 0.3
    }
  })
  return (
    <group>
      <mesh ref={r1}>
        <torusGeometry args={[3.4, 0.02, 16, 120]} />
        <meshStandardMaterial
          color="#00c853"
          emissive="#00c853"
          emissiveIntensity={0.6}
          transparent
          opacity={0.55}
        />
      </mesh>
      <mesh ref={r2} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[3.9, 0.015, 16, 120]} />
        <meshStandardMaterial
          color="#0a84ff"
          emissive="#0a84ff"
          emissiveIntensity={0.5}
          transparent
          opacity={0.45}
        />
      </mesh>
    </group>
  )
}

export function InfinityLoop() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ width: '100%', height: '100%' }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} />
        <pointLight position={[-5, -3, 2]} intensity={1.5} color="#00c853" />
        <pointLight position={[5, 3, 2]} intensity={1.2} color="#ff6b00" />
        <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.6}>
          <LoopTube />
        </Float>
        <MagicRings />
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  )
}
