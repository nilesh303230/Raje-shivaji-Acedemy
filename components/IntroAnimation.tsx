import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Trail } from '@react-three/drei';
import * as THREE from 'three';

const Jet = () => {
  const group = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (group.current) {
      // Fly forward
      const t = state.clock.getElapsedTime();
      
      // Complex flight path
      group.current.position.z = 20 - t * 15; // Move from back to front
      group.current.position.y = Math.sin(t * 2) * 2;
      group.current.rotation.z = Math.sin(t * 2) * 0.5; // Bank
      
      // Reset for loop if we wanted, but we want it to fly past
    }
  });

  return (
    <group ref={group} rotation={[0, Math.PI, 0]} position={[0, 0, 20]}>
      {/* Fuselage */}
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.8, 6, 8]} />
        <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Cockpit */}
      <mesh position={[0, 0.5, 1]}>
        <sphereGeometry args={[0.4, 16, 16]} />
        <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.5} opacity={0.8} transparent />
      </mesh>

      {/* Main Wings (Delta) */}
      <mesh position={[0, 0, -1]} rotation={[Math.PI / 2, 0, 0]}>
         <cylinderGeometry args={[0, 4, 3, 3]} /> 
         <meshStandardMaterial color="#1e293b" />
      </mesh>
      
       {/* Wing Trails */}
       <Trail width={2} length={8} color={new THREE.Color("#f59e0b")} attenuation={(t) => t * t}>
         <mesh position={[2.5, 0, -1]}>
           <sphereGeometry args={[0.1]} />
           <meshBasicMaterial color="orange" />
         </mesh>
       </Trail>
       <Trail width={2} length={8} color={new THREE.Color("#f59e0b")} attenuation={(t) => t * t}>
         <mesh position={[-2.5, 0, -1]}>
           <sphereGeometry args={[0.1]} />
           <meshBasicMaterial color="orange" />
         </mesh>
       </Trail>

      {/* Tail */}
      <mesh position={[0, 0.8, -2.5]} rotation={[0, 0, 0]}>
        <boxGeometry args={[0.1, 1.5, 1.5]} />
        <meshStandardMaterial color="#334155" />
      </mesh>

      {/* Canards (Rafale Feature) */}
      <mesh position={[0, 0, 1.2]}>
        <boxGeometry args={[2, 0.1, 0.8]} />
        <meshStandardMaterial color="#475569" />
      </mesh>
      
      {/* Engine Glow */}
      <pointLight position={[0, 0, -3]} color="orange" intensity={2} distance={5} />
    </group>
  );
};

export const IntroAnimation: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  // Auto complete after 2.8 seconds
  React.useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2800);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[100] bg-slate-900 flex items-center justify-center">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900" />
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 text-center">
        <h1 className="text-4xl font-black text-white tracking-widest uppercase animate-pulse">
          Rajeshivaji <span className="text-amber-500">Academy</span>
        </h1>
        <div className="w-64 h-1 bg-slate-700 mt-4 rounded-full overflow-hidden mx-auto">
            <div className="h-full bg-amber-500 animate-[width_2s_ease-out_forwards] w-full origin-left" />
        </div>
      </div>
      
      <Canvas camera={{ position: [0, 2, 8], fov: 60 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={5} />
        <Jet />
      </Canvas>
    </div>
  );
};
