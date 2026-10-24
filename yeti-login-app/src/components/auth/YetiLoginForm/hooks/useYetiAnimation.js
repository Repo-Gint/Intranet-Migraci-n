// src/components/auth/YetiLoginForm/hooks/useYetiAnimation.js
import { useRef, useEffect, useState, useCallback } from 'react';
import gsap from 'gsap';

export const useYetiAnimation = () => {
  const svgRef = useRef(null);
  const armLRef = useRef(null);
  const armRRef = useRef(null);
  const eyeLRef = useRef(null);
  const eyeRRef = useRef(null);
  const noseRef = useRef(null);
  const mouthRef = useRef(null);
  const chinRef = useRef(null);
  const faceRef = useRef(null);
  const eyebrowRef = useRef(null);
  const hairRef = useRef(null);
  const outerEarLRef = useRef(null);
  const outerEarRRef = useRef(null);
  const earHairLRef = useRef(null);
  const earHairRRef = useRef(null);
  const bodyBGRef = useRef(null);
  const bodyBGchangedRef = useRef(null);
  const twoFingersRef = useRef(null);

  const [eyesCovered, setEyesCovered] = useState(false);

  // Inicializar posiciones de los brazos en estado oculto
  useEffect(() => {
    if (armLRef.current && armRRef.current) {
      gsap.set(armLRef.current, { x: -93, y: 220, rotation: 105, transformOrigin: 'top left' });
      gsap.set(armRRef.current, { x: -93, y: 220, rotation: -105, transformOrigin: 'top right' });
    }
  }, []);

  // Parpadeo aleatorio natural
  useEffect(() => {
    let blinkTimeout;

    const startBlinking = (delay) => {
      blinkTimeout = setTimeout(() => {
        if (eyeLRef.current && eyeRRef.current && !eyesCovered) {
          gsap.to([eyeLRef.current, eyeRRef.current], {
            scaleY: 0,
            duration: 0.1,
            yoyo: true,
            repeat: 1,
            transformOrigin: 'center center',
            onComplete: () => startBlinking(Math.random() * 10000 + 2000),
          });
        } else {
          startBlinking(3000);
        }
      }, delay);
    };

    startBlinking(2000);
    return () => clearTimeout(blinkTimeout);
  }, [eyesCovered]);

  // Rastrear el cursor mientras se escribe el correo (Ajustado para mirar al frente al inicio)
  const trackEmailInput = useCallback((textLength, maxLen = 35) => {
  if (eyesCovered) return;

  let factorX = 0;

  if (textLength > 0) {
    const ratio = Math.min(Math.max(textLength / maxLen, 0), 1);
    factorX = (ratio - 0.5) * 2;
  }

  // Límites ajustados para evitar que la cara se tuerza o suba demasiado
  const eyeMaxX = 14; 
  const eyeMaxY = 3;  // Reducido de 6 a 3 para evitar elevación excesiva
  const faceMaxX = 6;
  const faceMaxY = 2; // Reducido de 4 a 2
  const rotationDeg = factorX * 2; // Inclinación suave (máximo 2 grados)

  const targetEyeX = factorX * eyeMaxX;
  const targetEyeY = Math.abs(factorX) * eyeMaxY;

  const targetFaceX = factorX * faceMaxX;
  const targetFaceY = Math.abs(factorX) * faceMaxY;

  // Animaciones suaves a ritmo de tecleo
  gsap.to([eyeLRef.current, eyeRRef.current], {
    x: targetEyeX,
    y: targetEyeY,
    duration: 0.15,
    ease: 'power1.out',
  });

  gsap.to([noseRef.current, mouthRef.current], {
    x: targetFaceX,
    y: targetFaceY,
    rotation: rotationDeg,
    transformOrigin: 'center center',
    duration: 0.15,
    ease: 'power1.out',
  });

  gsap.to(chinRef.current, {
    x: targetFaceX * 0.7,
    y: targetFaceY * 0.4,
    duration: 0.15,
    ease: 'power1.out',
  });

  gsap.to([faceRef.current, eyebrowRef.current], {
    x: targetFaceX * 0.4,
    y: targetFaceY * 0.3,
    skewX: -rotationDeg,
    transformOrigin: 'center top',
    duration: 0.15,
    ease: 'power1.out',
  });

  gsap.to([outerEarLRef.current, outerEarRRef.current], {
    x: targetFaceX * 0.2,
    y: -targetFaceY * 0.2,
    duration: 0.15,
    ease: 'power1.out',
  });

  gsap.to([earHairLRef.current, earHairRRef.current], {
    x: -targetFaceX * 0.2,
    y: -targetFaceY * 0.2,
    duration: 0.15,
    ease: 'power1.out',
  });

  gsap.to(hairRef.current, {
    x: targetFaceX * 0.4,
    duration: 0.15,
    ease: 'power1.out',
  });
}, [eyesCovered]);

  // Regresar la cara a la posición inicial al perder el foco
  const resetFace = useCallback(() => {
    gsap.to([
      eyeLRef.current,
      eyeRRef.current,
      noseRef.current,
      mouthRef.current,
      chinRef.current,
      faceRef.current,
      eyebrowRef.current,
      outerEarLRef.current,
      outerEarRRef.current,
      earHairLRef.current,
      earHairRRef.current,
      hairRef.current,
    ], {
      x: 0,
      y: 0,
      rotation: 0,
      skewX: 0,
      scaleX: 1,
      scaleY: 1,
      duration: 0.6,
      ease: 'expo.out',
    });
  }, []);

  // Taparse los ojos al enfocar la contraseña
  const coverEyes = useCallback(() => {
    if (!armLRef.current || !armRRef.current) return;
    setEyesCovered(true);
    gsap.killTweensOf([armLRef.current, armRRef.current]);
    gsap.set([armLRef.current, armRRef.current], { visibility: 'visible' });

    gsap.to(armLRef.current, { x: -93, y: 10, rotation: 0, duration: 0.45, ease: 'quad.out' });
    gsap.to(armRRef.current, { x: -93, y: 10, rotation: 0, duration: 0.45, ease: 'quad.out', delay: 0.05 });
  }, []);

  // Descubrirse los ojos al desenfocar la contraseña
  const uncoverEyes = useCallback(() => {
    if (!armLRef.current || !armRRef.current) return;
    setEyesCovered(false);

    gsap.killTweensOf([armLRef.current, armRRef.current]);
    gsap.to(armLRef.current, { y: 220, rotation: 105, duration: 0.8, ease: 'quad.out' });
    gsap.to(armRRef.current, {
      y: 220,
      rotation: -105,
      duration: 0.8,
      ease: 'quad.out',
      delay: 0.05,
      onComplete: () => {
        gsap.set([armLRef.current, armRRef.current], { visibility: 'hidden' });
      },
    });
  }, []);

  // Separar los dedos al activar "Show Password"
  const setPeeking = useCallback((isPeeking) => {
    if (!twoFingersRef.current) return;
    if (isPeeking) {
      gsap.to(twoFingersRef.current, {
        transformOrigin: 'bottom left',
        rotation: 30,
        x: -9,
        y: -2,
        duration: 0.35,
        ease: 'power2.inOut',
      });
    } else {
      gsap.to(twoFingersRef.current, {
        transformOrigin: 'bottom left',
        rotation: 0,
        x: 0,
        y: 0,
        duration: 0.35,
        ease: 'power2.inOut',
      });
    }
  }, []);

  return {
    refs: {
      svgRef,
      armLRef,
      armRRef,
      eyeLRef,
      eyeRRef,
      noseRef,
      mouthRef,
      chinRef,
      faceRef,
      eyebrowRef,
      hairRef,
      outerEarLRef,
      outerEarRRef,
      earHairLRef,
      earHairRRef,
      bodyBGRef,
      bodyBGchangedRef,
      twoFingersRef,
    },
    actions: {
      trackEmailInput,
      resetFace,
      coverEyes,
      uncoverEyes,
      setPeeking,
    },
  };
};