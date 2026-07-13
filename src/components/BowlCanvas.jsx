import React, { Suspense, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

// Procedural 3D Bowl
function Bowl() {
  return (
    <group position={[0, -0.6, 0]}>
      {/* Outer Ceramic Shell */}
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[2, 48, 24, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
        <meshStandardMaterial 
          color="#022c22" 
          roughness={0.15} 
          metalness={0.9} 
          side={THREE.DoubleSide} 
        />
      </mesh>
      
      {/* Gold Inner Lining / Rim */}
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.93, 2.0, 48]} />
        <meshStandardMaterial 
          color="#d4af37" 
          roughness={0.08} 
          metalness={1.0} 
          side={THREE.DoubleSide} 
        />
      </mesh>

      {/* Salad Base inside the Bowl */}
      <mesh position={[0, -0.15, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0, 1.85, 32]} />
        <meshStandardMaterial 
          color="#1e3f20" 
          roughness={0.9} 
        />
      </mesh>
    </group>
  );
}

// Procedural Ingredients that float and rotate
function FloatingIngredient({ type, speed, offset, scale = 1, basePos }) {
  const meshRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    
    // Smooth hover animation
    meshRef.current.position.y = basePos[1] + Math.sin(t * speed + offset) * 0.25;
    meshRef.current.position.x = basePos[0] + Math.cos(t * (speed * 0.5) + offset) * 0.15;
    
    // Slow rotational drift
    meshRef.current.rotation.x += 0.005;
    meshRef.current.rotation.y += 0.01;
    meshRef.current.rotation.z += 0.007;
  });

  if (type === 'avocado') {
    // Crescent shape for avocado
    return (
      <mesh ref={meshRef} position={basePos} scale={scale} castShadow>
        <torusGeometry args={[0.5, 0.15, 10, 24, Math.PI * 0.9]} />
        <meshStandardMaterial color="#4f8a10" roughness={0.7} metalness={0.1} />
      </mesh>
    );
  }

  if (type === 'broccoli') {
    // Cluster of green spheres for broccoli
    return (
      <group ref={meshRef} position={basePos} scale={scale}>
        <mesh castShadow>
          <sphereGeometry args={[0.22, 12, 12]} />
          <meshStandardMaterial color="#1e3f20" roughness={0.9} />
        </mesh>
        <mesh position={[0.1, 0.12, 0]} castShadow>
          <sphereGeometry args={[0.16, 10, 10]} />
          <meshStandardMaterial color="#2d5e30" roughness={0.9} />
        </mesh>
        <mesh position={[-0.1, 0.12, 0.05]} castShadow>
          <sphereGeometry args={[0.16, 10, 10]} />
          <meshStandardMaterial color="#2d5e30" roughness={0.9} />
        </mesh>
        <mesh position={[0, -0.18, 0]} rotation={[0, 0, 0]} castShadow>
          <cylinderGeometry args={[0.06, 0.06, 0.35, 8]} />
          <meshStandardMaterial color="#88a83d" roughness={0.8} />
        </mesh>
      </group>
    );
  }

  if (type === 'blueberry') {
    // Glossy dark blue sphere
    return (
      <mesh ref={meshRef} position={basePos} scale={scale} castShadow>
        <sphereGeometry args={[0.13, 16, 16]} />
        <meshStandardMaterial 
          color="#152238" 
          roughness={0.1} 
          metalness={0.7} 
        />
      </mesh>
    );
  }

  if (type === 'almond') {
    // Tan flat ellipsoid
    return (
      <mesh ref={meshRef} position={basePos} scale={[1.4 * scale, 0.75 * scale, 0.85 * scale]} castShadow>
        <sphereGeometry args={[0.13, 16, 16]} />
        <meshStandardMaterial color="#ab7d4d" roughness={0.85} />
      </mesh>
    );
  }

  if (type === 'mint') {
    // Dual cones representing mint leaves
    return (
      <group ref={meshRef} position={basePos} scale={scale}>
        <mesh castShadow rotation={[0.2, 0.1, 0.3]}>
          <coneGeometry args={[0.15, 0.45, 4]} />
          <meshStandardMaterial color="#3fa356" roughness={0.6} side={THREE.DoubleSide} />
        </mesh>
      </group>
    );
  }

  if (type === 'oil') {
    // Shiny gold translucent drops
    return (
      <mesh ref={meshRef} position={basePos} scale={scale} castShadow>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshPhysicalMaterial 
          color="#ffdf00" 
          roughness={0.0} 
          transmission={0.8} 
          thickness={0.3} 
        />
      </mesh>
    );
  }

  return null;
}

// Sparkly quinoa particles
function QuinoaField({ count = 80 }) {
  const pointsRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = t * 0.03;
    pointsRef.current.rotation.x = Math.sin(t * 0.01) * 0.05;
  });

  const [positions] = useState(() => {
    const pos = [];
    for (let i = 0; i < count; i++) {
      const radius = 1.5 + Math.random() * 2.5;
      const theta = Math.random() * Math.PI * 2;
      const y = -0.5 + Math.random() * 2.5;
      pos.push(
        Math.cos(theta) * radius,
        y,
        Math.sin(theta) * radius
      );
    }
    return new Float32Array(pos);
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute 
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial 
        color="#d4af37" 
        size={0.05} 
        sizeAttenuation 
        transparent 
        opacity={0.65} 
      />
    </points>
  );
}

// Mouse interaction wrapper
function InteractionWrapper({ children }) {
  const groupRef = useRef();
  const { viewport } = useThree();

  useFrame((state) => {
    // Mouse tracking for subtle parallax effect
    const x = (state.pointer.x * viewport.width) / 10;
    const y = (state.pointer.y * viewport.height) / 10;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, x * 0.2, 0.05);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -y * 0.2, 0.05);
  });

  return <group ref={groupRef}>{children}</group>;
}

export default function BowlCanvas() {
  const [hasError, setHasError] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(false);
  }, []);

  if (hasError) {
    return <FallbackHeroImage />;
  }

  return (
    <div className="relative w-full h-[500px] md:h-[600px] lg:h-full flex items-center justify-center">
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-10 w-10 border-4 border-luxury-gold border-t-transparent rounded-full animate-spin" />
        </div>
      )}
      
      <div className="w-full h-full">
        <Canvas
          shadows
          onError={() => setHasError(true)}
          className="w-full h-full"
        >
          <PerspectiveCamera makeDefault position={[0, 1.8, 5]} fov={45} />
          <ambientLight intensity={0.4} />
          
          {/* Main Cinematic Spotlight */}
          <spotLight 
            position={[5, 8, 5]} 
            angle={0.3} 
            penumbra={0.8} 
            intensity={1.8} 
            castShadow 
            shadow-mapSize={[1024, 1024]}
            color="#f3e5ab"
          />

          {/* Secondary Emerald Fill Light */}
          <pointLight 
            position={[-4, 3, -2]} 
            intensity={1.2} 
            color="#043e32" 
          />

          {/* Gold Accent Rim Light */}
          <pointLight 
            position={[0, -2, 2]} 
            intensity={0.8} 
            color="#d4af37" 
          />

          <InteractionWrapper>
            <Suspense fallback={null}>
              <group position={[0, -0.2, 0]}>
                <Bowl />
                
                {/* Floating healthy ingredients clustered above the bowl */}
                <FloatingIngredient type="avocado" speed={1.2} offset={0} scale={0.7} basePos={[-1.2, 0.5, 0.4]} />
                <FloatingIngredient type="broccoli" speed={1.0} offset={1.5} scale={1.0} basePos={[1.1, 0.7, -0.3]} />
                <FloatingIngredient type="blueberry" speed={1.6} offset={3} scale={0.9} basePos={[-0.4, 0.9, 1.1]} />
                <FloatingIngredient type="almond" speed={1.4} offset={4.5} scale={1.1} basePos={[0.8, 0.4, 0.8]} />
                <FloatingIngredient type="mint" speed={1.1} offset={2.1} scale={1.0} basePos={[-0.8, 0.8, -0.8]} />
                <FloatingIngredient type="oil" speed={2.0} offset={0.5} scale={0.8} basePos={[0.1, 1.2, 0.2]} />
                <FloatingIngredient type="blueberry" speed={1.5} offset={5.2} scale={0.7} basePos={[0.3, 0.8, -1.0]} />
                <FloatingIngredient type="almond" speed={1.3} offset={2.8} scale={0.8} basePos={[-1.0, 0.3, 1.0]} />

                <QuinoaField count={60} />
              </group>
            </Suspense>
          </InteractionWrapper>

          <OrbitControls 
            enableZoom={false} 
            maxPolarAngle={Math.PI / 2.2} 
            minPolarAngle={Math.PI / 4} 
          />
        </Canvas>
      </div>
    </div>
  );
}

// Premium Fallback layout in case Three.js/WebGL fails to load
function FallbackHeroImage() {
  return (
    <div className="relative w-full h-[500px] lg:h-[600px] flex items-center justify-center">
      <div className="relative glass-gold rounded-full h-[320px] w-[320px] md:h-[400px] md:w-[400px] flex items-center justify-center p-8 glow-gold overflow-hidden animate-float-slow">
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-emerald/30 to-transparent mix-blend-overlay" />
        <img
          src="/images/special_buddhabowl.png"
          alt="Gourmet Wellness Salad Bowl"
          className="w-[85%] h-[85%] object-contain rounded-full shadow-2xl border border-luxury-gold/20"
        />
        
        {/* Floating virtual accents */}
        <div className="absolute top-8 left-12 bg-luxury-matteBlack/90 text-luxury-gold border border-luxury-gold/30 px-3 py-1 rounded-full text-xs font-semibold tracking-wider">
          🥑 Fresh Avocado
        </div>
        <div className="absolute bottom-16 right-4 bg-luxury-matteBlack/90 text-luxury-gold border border-luxury-gold/30 px-3 py-1 rounded-full text-xs font-semibold tracking-wider">
          🥦 Organic Broccoli
        </div>
        <div className="absolute top-1/2 right-6 bg-luxury-matteBlack/90 text-luxury-gold border border-luxury-gold/30 px-3 py-1 rounded-full text-xs font-semibold tracking-wider">
          🍇 Antioxidant Berries
        </div>
      </div>
    </div>
  );
}
