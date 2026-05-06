"use client";
import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function ParticleSphere() {
    const ref = useRef<any>(null);

    // Generate scale-normalized points on a sphere
    const positions = useMemo(() => {
        const count = 5000;
        const positions = new Float32Array(count * 3); // Fix: count * 3 not 4
        const radius = 23;

        for (let i = 0; i < count; i++) {
            const theta = THREE.MathUtils.randFloatSpread(360);
            const phi = THREE.MathUtils.randFloatSpread(360);

            const x = (Math.random() - 0.5) * 2;
            const y = (Math.random() - 0.5) * 2;
            const z = (Math.random() - 0.5) * 2;

            // Normalize and scale to radius
            const dist = Math.sqrt(x * x + y * y + z * z);
            positions[i * 3] = (x / dist) * radius;
            positions[i * 3 + 1] = (y / dist) * radius;
            positions[i * 3 + 2] = (z / dist) * radius;
        }
        return positions;
    }, []);

    useFrame(({ clock }) => {
        if (!ref.current) return;
        const t = clock.getElapsedTime();

        // Rotate the sphere
        ref.current.rotation.y = t * 0.1;
        ref.current.rotation.z = t * 0.05;
    });

    return (
        <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
            <PointMaterial
                transparent
                color="#22d3ee"
                size={0.1}
                sizeAttenuation={true}
                depthWrite={false}
                opacity={0.8}
            />
        </Points>
    );
}

export default function Background() {
    return (
        <div className="fixed inset-0 z-0 pointer-events-none">
            <Canvas camera={{ position: [0, 0, 30], fov: 50 }}>
                <group position={[0, 2, 0]}>
                    <ParticleSphere />
                </group>
            </Canvas>
        </div>
    );
}
