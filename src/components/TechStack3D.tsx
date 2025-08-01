import { Float, Text } from '@react-three/drei';

export default function TechStack3D() {
  return (
    <Float speed={2} rotationIntensity={1}>
      <Text
        position={[2, 0.5, 0]}
        fontSize={0.5}
        color="hotpink"
        anchorX="center"
        anchorY="middle"
      >
        React · Laravel · TS
      </Text>
    </Float>
  );
}
