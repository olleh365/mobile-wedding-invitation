import { useEffect, useMemo, useState } from 'react';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import type { ISourceOptions } from '@tsparticles/engine';

/**
 * 우아한 꽃잎/하트 파티클 효과
 * 모노크롬 미니멀 테마에 맞춰 은은하고 세련된 효과
 */
const FloatingPetals = () => {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    })
      .then(() => {
        setInit(true);
      })
      .catch((error) => {
        // 파티클 엔진 초기화 실패 시 조용히 무시 (핵심 기능이 아님)
        console.warn('Particles engine failed to load:', error);
      });
  }, []);

  const options: ISourceOptions = useMemo(
    () => ({
      fullScreen: {
        enable: true,
        zIndex: 1, // 콘텐츠 위에 배치 (메인 이미지 위)
      },
      fpsLimit: 60,
      particles: {
        number: {
          value: 25, // 파티클 수 (너무 많으면 산만함)
          density: {
            enable: true,
            width: 800,
            height: 800,
          },
        },
        color: {
          value: ['#f5d0d0', '#e8c4c4', '#d4a5a5', '#c9b1b1', '#ddd'], // 은은한 핑크/그레이 톤
        },
        shape: {
          type: ['circle', 'heart'], // 원형과 하트 혼합
        },
        opacity: {
          value: { min: 0.3, max: 0.6 }, // 투명하게
          animation: {
            enable: true,
            speed: 0.5,
            sync: false,
          },
        },
        size: {
          value: { min: 3, max: 8 },
          animation: {
            enable: true,
            speed: 2,
            sync: false,
          },
        },
        move: {
          enable: true,
          speed: 1.5, // 아래로 떨어지는 속도 증가
          direction: 'bottom' as const,
          random: false,
          straight: false,
          outModes: {
            default: 'out' as const,
            top: 'out' as const,
            bottom: 'out' as const,
          },
          drift: 0, // 좌우 흔들림 제거
          gravity: {
            enable: false,
          },
        },
        rotate: {
          value: { min: 0, max: 360 },
          direction: 'random' as const,
          animation: {
            enable: true,
            speed: 3,
          },
        },
        wobble: {
          enable: true,
          distance: 3, // 좌우 흔들림 최소화
          speed: 2, // 흔들림 속도 감소
        },
        tilt: {
          enable: true,
          value: { min: 0, max: 20 },
          direction: 'random' as const,
          animation: {
            enable: true,
            speed: 5,
          },
        },
      },
      detectRetina: true,
      background: {
        color: 'transparent',
      },
    }),
    []
  );

  if (!init) {
    return null;
  }

  return <Particles id="floating-petals" options={options} />;
};

export default FloatingPetals;
