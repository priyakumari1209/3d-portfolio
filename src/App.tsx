import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage } from '@react-three/drei';
import Hero3D from './components/Hero3D';
import TechStack3D from './components/TechStack3D';
import AboutMePanel from './components/AboutMePanel';
import { AmbientLight } from 'three';

export default function App() {
  return (
    <div className="w-full h-screen bg-gradient-to-br from-gray-900 to-black text-white">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
        <AmbientLight intensity={0.5} />
        <Stage environment="city" intensity={0.6}>
          <Hero3D />
          <TechStack3D />
        </Stage>
        <OrbitControls enableZoom={false} />
      </Canvas>

      <div className="absolute top-5 left-5 p-6 backdrop-blur bg-white/10 rounded-xl shadow-lg max-w-md">
        <AboutMePanel />
      </div>
    </div>
  );
}
