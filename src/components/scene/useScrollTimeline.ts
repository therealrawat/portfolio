import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import type { LogoRigHandle } from './LogoModel';
import { SCENE_STEPS } from './sceneSteps';

gsap.registerPlugin(ScrollTrigger);

interface UseScrollTimelineParams {
  trackRef: RefObject<HTMLElement | null>;
  glowRef: RefObject<HTMLDivElement | null>;
  stepRefs: RefObject<(HTMLDivElement | null)[]>;
  heroRoleARef: RefObject<HTMLSpanElement | null>;
  heroRoleBRef: RefObject<HTMLSpanElement | null>;
  rig: LogoRigHandle | null;
  isMobile: boolean;
  reducedMotion: boolean;
  theme: 'light' | 'dark';
  onProgress?: (progress: number) => void;
}

const MAX_WIDE_Y_RAD = THREE.MathUtils.degToRad(70);

function clampWideRotationY(rad: number, isWide: boolean): number {
  if (!isWide) return rad;
  // Fold continuous angles into a +/-70 deg pendulum swing so wide logos never go edge-on
  return Math.sin(rad) * MAX_WIDE_Y_RAD;
}

/**
 * Binds a single normalized (0..1) GSAP timeline to ScrollTrigger on `.scene-track`.
 * Animates the WebGL logo rig, crossfading TextSteps layers, and the radial background glow.
 */
export function useScrollTimeline({
  trackRef,
  glowRef,
  stepRefs,
  heroRoleARef,
  heroRoleBRef,
  rig,
  isMobile,
  reducedMotion,
  theme,
  onProgress,
}: UseScrollTimelineParams) {
  useEffect(() => {
    const track = trackRef.current;
    if (!track || reducedMotion) return;

    const ctx = gsap.context(() => {
      const steps = stepRefs.current || [];

      const tl = gsap.timeline({
        defaults: { ease: 'none', force3D: true },
        scrollTrigger: {
          trigger: track,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.85,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            onProgress?.(self.progress);
          },
        },
      });

      // Keep timeline normalized over 0..1 duration so timeRange values map directly to scroll progress
      tl.set({}, {}, 1);

      // ── Step 0 Hero Role Morph (0.02 -> 0.065): "A Sr. Software Engineer" -> "Wannabe Product Manager" ──
      if (heroRoleARef.current && heroRoleBRef.current) {
        tl.fromTo(
          heroRoleARef.current,
          { opacity: 1, y: 0, filter: 'blur(0px)' },
          {
            opacity: 0,
            y: -16,
            filter: 'blur(8px)',
            duration: 0.035,
            ease: 'power2.in',
          },
          0.02
        );
        tl.fromTo(
          heroRoleBRef.current,
          { opacity: 0, y: 16, filter: 'blur(8px)' },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.04,
            ease: 'power2.out',
          },
          0.035
        );
      }

      // ── Step 0 Hero Exit (0.11 -> 0.17): blurs out, lifts slightly, background glow dims ──
      const heroEl = steps[0];
      if (heroEl) {
        const [, , exitStart, exitEnd] = SCENE_STEPS[0].timeRange;
        tl.fromTo(
          heroEl,
          { autoAlpha: 1, y: 0, filter: 'blur(0px)' },
          {
            autoAlpha: 0,
            y: -20,
            filter: 'blur(8px)',
            duration: exitEnd - exitStart,
            ease: 'power2.in',
          },
          exitStart
        );
      }

      if (glowRef.current) {
        const heroGlow = SCENE_STEPS[0].glow;
        gsap.set(glowRef.current, {
          opacity: heroGlow.opacity,
          scale: heroGlow.scale,
          left: `${heroGlow.xPercent}%`,
          top: `${heroGlow.yPercent}%`,
          xPercent: -50,
          yPercent: -50,
        });

        // Dim glow slightly during hero exit while logo prepares to emerge
        tl.to(
          glowRef.current,
          { opacity: 0.25, duration: 0.1, ease: 'power1.out' },
          0.1
        );
      }

      // ── Steps 1..4 Text Crossfades (with ~0.03 overlap) & Glow Shifts ──
      for (let i = 1; i < SCENE_STEPS.length; i++) {
        const cfg = SCENE_STEPS[i];
        const el = steps[i];
        const [enterStart, enterEnd, exitStart, exitEnd] = cfg.timeRange;

        if (el) {
          tl.fromTo(
            el,
            { autoAlpha: 0, y: 20, filter: 'blur(8px)' },
            {
              autoAlpha: 1,
              y: 0,
              filter: 'blur(0px)',
              duration: enterEnd - enterStart,
              ease: 'power2.out',
            },
            enterStart
          );

          tl.to(
            el,
            {
              autoAlpha: 0,
              y: -16,
              filter: 'blur(8px)',
              duration: exitEnd - exitStart,
              ease: 'power2.in',
            },
            exitStart
          );
        }

        if (glowRef.current) {
          tl.to(
            glowRef.current,
            {
              opacity: cfg.glow.opacity,
              scale: cfg.glow.scale,
              x: `${(cfg.glow.xPercent - 50) * 0.9}vw`,
              y: `${(cfg.glow.yPercent - 46) * 0.9}vh`,
              duration: Math.max(0.08, enterEnd - enterStart + 0.04),
              ease: 'sine.inOut',
            },
            enterStart
          );
        }
      }

      // Fade background radial glow cleanly to 0 before pin releases (0.89 -> 0.98)
      if (glowRef.current) {
        tl.to(
          glowRef.current,
          {
            opacity: 0,
            duration: 0.09,
            ease: 'power1.inOut',
          },
          0.89
        );
      }

      // ── 3D Logo Choreography (driven imperatively via Three.js Group & Materials) ──
      if (rig?.group && rig.materials.length > 0) {
        const { group, materials, isWideLogo } = rig;
        const initialHex = theme === 'dark' ? SCENE_STEPS[0].logo.colorDark : SCENE_STEPS[0].logo.colorLight;
        const primaryColor = new THREE.Color(initialHex);
        const proxy = {
          opacity: 0,
          emissive: 0,
          r: primaryColor.r,
          g: primaryColor.g,
          b: primaryColor.b,
          wireMix: 0,
        };

        const syncMaterials = () => {
          const isWire = proxy.wireMix >= 0.5;
          materials.forEach((mat) => {
            mat.opacity = proxy.opacity;
            mat.emissiveIntensity = proxy.emissive;
            mat.color.setRGB(proxy.r, proxy.g, proxy.b);
            if (mat.wireframe !== isWire) {
              mat.wireframe = isWire;
            }
          });
        };

        // Initial resting state before scroll
        group.position.set(0, 0, 0);
        group.rotation.set(0, -Math.PI / 2, 0);
        group.scale.setScalar(0);
        syncMaterials();

        // 0.13 - 0.26: Logo emerges from darkness at center (scale 0.3 -> 1, rotY -90deg -> 0)
        tl.fromTo(
          group.scale,
          { x: 0.3, y: 0.3, z: 0.3 },
          { x: 1, y: 1, z: 1, duration: 0.13, ease: 'power3.out' },
          0.13
        );
        tl.fromTo(
          group.rotation,
          { y: -Math.PI / 2, x: isWideLogo ? -0.18 : 0 },
          {
            y: 0,
            x: isWideLogo ? 0.08 : 0,
            duration: 0.13,
            ease: 'power3.out',
          },
          0.13
        );
        tl.to(
          group.position,
          {
            x: isMobile ? SCENE_STEPS[1].logo.xMobile : SCENE_STEPS[1].logo.xDesktop,
            y: isMobile ? SCENE_STEPS[1].logo.yMobile : SCENE_STEPS[1].logo.yDesktop,
            z: 0,
            duration: 0.13,
            ease: 'power2.out',
          },
          0.13
        );
        tl.to(
          proxy,
          {
            opacity: 1,
            emissive: 0.22,
            duration: 0.11,
            ease: 'power2.out',
            onUpdate: syncMaterials,
          },
          0.13
        );

        // Animate through Steps 1 -> 4
        for (let i = 1; i < SCENE_STEPS.length; i++) {
          const stepCfg = SCENE_STEPS[i];
          const [enterStart, enterEnd, exitStart] = stepCfg.timeRange;
          const prevExit = SCENE_STEPS[i - 1].timeRange[3];
          const moveStart = i === 1 ? 0.24 : Math.max(prevExit - 0.04, enterStart - 0.03);
          const moveDuration = Math.max(0.11, exitStart - moveStart);

          const targetX = isMobile ? stepCfg.logo.xMobile : stepCfg.logo.xDesktop;
          const targetY = isMobile ? stepCfg.logo.yMobile : stepCfg.logo.yDesktop;
          const targetRotY = clampWideRotationY(stepCfg.logo.rotY, isWideLogo);
          const targetRotX = isWideLogo ? stepCfg.logo.rotX * 1.8 : stepCfg.logo.rotX;
          const targetHex = theme === 'dark' ? stepCfg.logo.colorDark : stepCfg.logo.colorLight;
          const targetColor = new THREE.Color(targetHex);

          tl.to(
            group.position,
            {
              x: targetX,
              y: targetY,
              z: stepCfg.logo.z,
              duration: moveDuration,
              ease: 'power2.inOut',
            },
            moveStart
          );

          tl.to(
            group.rotation,
            {
              x: targetRotX,
              y: targetRotY,
              z: stepCfg.logo.rotZ,
              duration: moveDuration,
              ease: 'power2.inOut',
            },
            moveStart
          );

          tl.to(
            group.scale,
            {
              x: stepCfg.logo.scale,
              y: stepCfg.logo.scale,
              z: stepCfg.logo.scale,
              duration: moveDuration,
              ease: 'power2.inOut',
            },
            moveStart
          );

          tl.to(
            proxy,
            {
              opacity: stepCfg.logo.opacity,
              emissive: stepCfg.logo.emissiveIntensity,
              r: targetColor.r,
              g: targetColor.g,
              b: targetColor.b,
              wireMix: stepCfg.logo.wireframe ? 1 : 0,
              duration: Math.max(0.08, enterEnd - enterStart + 0.04),
              ease: 'sine.inOut',
              onUpdate: syncMaterials,
            },
            moveStart
          );
        }

        // Final 10% (0.90 -> 1.00): Logo translates upward off-screen as pin releases
        tl.to(
          group.position,
          {
            y: 6.2,
            z: -0.6,
            duration: 0.1,
            ease: 'power2.in',
          },
          0.9
        );
        tl.to(
          proxy,
          {
            opacity: 0,
            duration: 0.08,
            ease: 'power1.in',
            onUpdate: syncMaterials,
          },
          0.92
        );
      }
    }, track);

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
    };
  }, [trackRef, glowRef, stepRefs, heroRoleARef, heroRoleBRef, rig, isMobile, reducedMotion, theme, onProgress]);
}
