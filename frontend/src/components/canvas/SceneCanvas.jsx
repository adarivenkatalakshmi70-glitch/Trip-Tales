import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Preload } from '@react-three/drei'
import { CanvasErrorBoundary } from './CanvasErrorBoundary'

const DEFAULT_CAMERA = {
  position: [0, 0, 5],
  fov: 45,
  near: 0.1,
  far: 100,
}

const DEFAULT_GL = {
  antialias: true,
  alpha: true,
  powerPreference: 'high-performance',
}

/**
 * Reusable React Three Fiber canvas wrapper prepared for future 3D scenes.
 * Handles responsive DPR, WebGL defaults, Suspense preloading, and error isolation.
 */
export function SceneCanvas({
  children,
  className = '',
  camera,
  gl,
  dpr = [1, 2],
  frameloop = 'always',
  fallback = null,
  ...props
}) {
  return (
    <CanvasErrorBoundary fallback={fallback}>
      <div className={`tt-canvas-layer ${className}`.trim()}>
        <Canvas
          dpr={dpr}
          frameloop={frameloop}
          camera={{ ...DEFAULT_CAMERA, ...camera }}
          gl={{ ...DEFAULT_GL, ...gl }}
          {...props}
        >
          <Suspense fallback={null}>
            {children}
            <Preload all />
          </Suspense>
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  )
}
