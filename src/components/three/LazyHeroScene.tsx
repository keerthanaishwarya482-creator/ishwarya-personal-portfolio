import { Suspense, lazy } from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePortfolio';

const HeroScene = lazy(() => import('@/components/three/HeroScene'));

function SceneFallback() {
  return (
    <div
      aria-hidden
      className="absolute inset-0"
      style={{
        background:
          'radial-gradient(ellipse 60% 45% at 50% 42%, rgba(139,92,246,0.22), transparent 70%), radial-gradient(ellipse 40% 35% at 70% 65%, rgba(34,211,238,0.12), transparent 70%)',
      }}
    />
  );
}

/**
 * Lazy-loaded 3D hero scene with a graceful static-gradient fallback for
 * reduced-motion preferences or devices that fail to render WebGL.
 */
export default function LazyHeroScene() {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) return <SceneFallback />;

  return (
    <Suspense fallback={<SceneFallback />}>
      <div className="hero-scene-canvas absolute inset-0">
        <HeroScene />
      </div>
    </Suspense>
  );
}
