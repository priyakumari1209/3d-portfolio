import { ThreeElements } from '@react-three/fiber';
import { JSX } from 'react';

declare global {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }
}
