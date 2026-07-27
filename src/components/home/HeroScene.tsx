import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function FacetedCore() {
  const group = useRef<THREE.Group>(null)
  useFrame((_, delta) => {
    if (!group.current) return
    group.current.rotation.y += delta * 0.12
    group.current.rotation.x += delta * 0.04
  })

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[2.1, 1]} />
        <meshBasicMaterial color="#ff5a1f" wireframe transparent opacity={0.35} />
      </mesh>
      <mesh scale={0.62}>
        <icosahedronGeometry args={[2.1, 0]} />
        <meshBasicMaterial color="#a7abb4" wireframe transparent opacity={0.25} />
      </mesh>
    </group>
  )
}

function Particles() {
  const points = useRef<THREE.Points>(null)
  const count = 260

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14
      arr[i * 3 + 1] = (Math.random() - 0.5) * 9
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8
    }
    return arr
  }, [])

  useFrame((state, delta) => {
    if (!points.current) return
    points.current.rotation.y += delta * 0.02
    const t = state.clock.elapsedTime
    points.current.position.y = Math.sin(t * 0.15) * 0.15
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#d8dade" size={0.028} transparent opacity={0.55} sizeAttenuation />
    </points>
  )
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 45 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true }}
      className="!absolute inset-0"
    >
      <FacetedCore />
      <Particles />
    </Canvas>
  )
}
