'use client'

import React, { useRef, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import {
    Float,
    OrbitControls,
    PerspectiveCamera,
    MeshDistortMaterial,
    MeshWobbleMaterial,
    Environment,
    ContactShadows,
    Sphere,
    Icosahedron,
    Sparkles,
    Stars,
    AdaptiveDpr,
    Preload
} from '@react-three/drei'
import * as THREE from 'three'

function CrystalCore({ isMobile }: { isMobile: boolean }) {
    const groupRef = useRef<THREE.Group>(null)
    const coreRef = useRef<THREE.Mesh>(null)

    useFrame((state) => {
        if (!groupRef.current || !coreRef.current) return
        const t = state.clock.getElapsedTime()

        groupRef.current.rotation.y = t * 0.15
        const scale = 1.1 + Math.sin(t * 1.5) * 0.1
        coreRef.current.scale.set(scale, scale, scale)
        coreRef.current.rotation.x = t * 0.2
    })

    // Significantly reduce count for mobile to fix lag
    const shardCount = isMobile ? 6 : 15

    return (
        <group ref={groupRef}>
            <mesh ref={coreRef}>
                <Icosahedron args={[1.3, isMobile ? 8 : 15]}>
                    <MeshDistortMaterial
                        color="#3b82f6"
                        speed={isMobile ? 2 : 4}
                        distort={0.4}
                        radius={1.3}
                        metalness={1}
                        roughness={0}
                        emissive="#1d4ed8"
                        emissiveIntensity={2}
                    />
                </Icosahedron>
            </mesh>

            {[...Array(shardCount)].map((_, i) => (
                <Float
                    key={i}
                    speed={isMobile ? 1.5 : 3}
                    rotationIntensity={1}
                    floatIntensity={1}
                >
                    <mesh
                        position={[
                            Math.cos((i / shardCount) * Math.PI * 2) * 3,
                            Math.sin((i / shardCount) * Math.PI * 2) * 3,
                            (Math.random() - 0.5) * 2
                        ]}
                    >
                        <octahedronGeometry args={[0.2, 0]} />
                        <MeshWobbleMaterial
                            color={i % 2 === 0 ? "#60a5fa" : "#a855f7"}
                            speed={2}
                            factor={0.4}
                            metalness={0.9}
                            roughness={0.2}
                            emissive={i % 2 === 0 ? "#2563eb" : "#7e22ce"}
                            emissiveIntensity={1.5}
                        />
                    </mesh>
                </Float>
            ))}

            {!isMobile && (
                <Sphere args={[3.2, 32, 32]}>
                    <meshBasicMaterial color="#3b82f6" transparent opacity={0.03} side={THREE.DoubleSide} wireframe />
                </Sphere>
            )}
        </group>
    )
}

function Atmosphere({ isMobile }: { isMobile: boolean }) {
    return (
        <>
            <Stars
                radius={100}
                depth={50}
                count={isMobile ? 800 : 3000}
                factor={4}
                saturation={0}
                fade
                speed={1}
            />
            <Sparkles
                count={isMobile ? 30 : 150}
                size={isMobile ? 2 : 4}
                scale={10}
                speed={0.4}
                color="#ffffff"
                opacity={0.3}
            />
            <Environment preset="city" />
        </>
    )
}

export function ThreeScene() {
    const [isMobile, setIsMobile] = useState(false)

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 1024)
        checkMobile()
        window.addEventListener('resize', checkMobile)
        return () => window.removeEventListener('resize', checkMobile)
    }, [])

    return (
        <div className="w-full h-full pointer-events-none lg:pointer-events-auto">
            <Canvas
                dpr={[1, isMobile ? 1 : 1.5]}
                camera={{ position: [0, 0, 10], fov: 45 }}
                gl={{
                    antialias: false,
                    alpha: true,
                    powerPreference: "high-performance",
                    stencil: false,
                    depth: true
                }}
                performance={{ min: 0.5 }}
            >
                <AdaptiveDpr pixelated />
                <PerspectiveCamera makeDefault position={[0, 0, 10]} />
                <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />

                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={2} color="#3b82f6" />
                <pointLight position={[-10, -10, 10]} intensity={1.5} color="#a855f7" />

                <Atmosphere isMobile={isMobile} />
                <CrystalCore isMobile={isMobile} />
                <Preload all />

                {!isMobile && (
                    <ContactShadows
                        position={[0, -4.5, 0]}
                        opacity={0.4}
                        scale={15}
                        blur={3}
                        far={6}
                    />
                )}
            </Canvas>
        </div>
    )
}
