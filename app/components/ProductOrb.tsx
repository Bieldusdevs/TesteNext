'use client'

import { OrbitControls, Environment, Float } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'

function Jewel() {
  return (
    <Float speed={1.2} rotationIntensity={0.35} floatIntensity={0.6}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.4, 0.12, 64, 180]} />
        <meshStandardMaterial color="#d4af68" metalness={1} roughness={0.18} />
      </mesh>
      <mesh position={[0, 0.08, 0]}>
        <octahedronGeometry args={[0.72, 3]} />
        <meshPhysicalMaterial color="#f8f4e8" transmission={0.35} thickness={0.7} roughness={0.03} metalness={0} clearcoat={1} />
      </mesh>
      <mesh position={[0, -0.22, 0]} scale={[0.75, 0.18, 0.75]}>
        <cylinderGeometry args={[0.72, 0.55, 0.35, 8]} />
        <meshStandardMaterial color="#c8a96a" metalness={1} roughness={0.2} />
      </mesh>
    </Float>
  )
}

export function ProductOrb() {
  return (
    <div className="h-[420px] w-full overflow-hidden rounded-[2rem] border border-white/10 bg-black/30 shadow-editorial md:h-[620px]" data-cursor>
      <Canvas camera={{ position: [0, 0.6, 5.2], fov: 38 }} dpr={[1, 1.8]}>
        <color attach="background" args={["#070707"]} />
        <ambientLight intensity={0.7} />
        <spotLight position={[3, 4, 5]} angle={0.35} penumbra={1} intensity={3} color="#f1ddae" />
        <pointLight position={[-3, -1, 2]} intensity={1.2} color="#c8a96a" />
        <Jewel />
        <Environment preset="city" />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.7} />
      </Canvas>
    </div>
  )
}
