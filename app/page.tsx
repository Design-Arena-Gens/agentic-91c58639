"use client";

import { useEffect, useRef, useState } from "react";

const useSoundEffects = () => {
  const startedRef = useRef(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const AudioConstructor = typeof window !== "undefined"
      ? window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      : undefined;

    if (!AudioConstructor) {
      return;
    }

    let ctx: AudioContext | null = null;
    const cleanupFns: Array<() => void> = [];

    const playEngineHum = (context: AudioContext, startTime: number) => {
      const osc = context.createOscillator();
      const gain = context.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(120, startTime);
      osc.frequency.linearRampToValueAtTime(140, startTime + 2.5);
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.exponentialRampToValueAtTime(0.08, startTime + 0.4);
      gain.gain.linearRampToValueAtTime(0.06, startTime + 2.5);
      gain.gain.linearRampToValueAtTime(0.0001, startTime + 4.5);
      osc.connect(gain).connect(context.destination);
      osc.start(startTime);
      osc.stop(startTime + 4.6);
      return () => {
        try {
          osc.disconnect();
          gain.disconnect();
        } catch (error) {
          // ignore disconnect issues during unmount
        }
      };
    };

    const playBrakeSqueal = (context: AudioContext, startTime: number) => {
      const osc = context.createOscillator();
      const gain = context.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(1100, startTime);
      osc.frequency.exponentialRampToValueAtTime(220, startTime + 0.6);
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.exponentialRampToValueAtTime(0.2, startTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.65);
      osc.connect(gain).connect(context.destination);
      osc.start(startTime);
      osc.stop(startTime + 0.7);
      return () => {
        try {
          osc.disconnect();
          gain.disconnect();
        } catch (error) {
          // ignore disconnect issues during unmount
        }
      };
    };

    const playHornBeep = (context: AudioContext, startTime: number) => {
      const osc = context.createOscillator();
      const gain = context.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(440, startTime);
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.exponentialRampToValueAtTime(0.12, startTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.18);
      osc.connect(gain).connect(context.destination);
      osc.start(startTime);
      osc.stop(startTime + 0.2);
      return () => {
        try {
          osc.disconnect();
          gain.disconnect();
        } catch (error) {
          // ignore disconnect issues during unmount
        }
      };
    };

    const playMonkeyChatter = (context: AudioContext, startTime: number) => {
      const bufferSize = context.sampleRate * 0.6;
      const buffer = context.createBuffer(1, bufferSize, context.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i += 1) {
        const t = i / context.sampleRate;
        const vibrato = Math.sin(t * 28 * Math.PI) * 0.4;
        data[i] = Math.random() * 0.3 + vibrato * 0.7;
      }
      const noise = context.createBufferSource();
      noise.buffer = buffer;
      const filter = context.createBiquadFilter();
      filter.type = "bandpass";
      filter.Q.value = 4;
      filter.frequency.setValueAtTime(1200, startTime);
      const gain = context.createGain();
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.exponentialRampToValueAtTime(0.16, startTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.04, startTime + 0.3);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.6);
      noise.connect(filter).connect(gain).connect(context.destination);
      noise.start(startTime);
      noise.stop(startTime + 0.6);
      return () => {
        try {
          noise.disconnect();
          filter.disconnect();
          gain.disconnect();
        } catch (error) {
          // ignore disconnect issues during unmount
        }
      };
    };

    const kickOff = async () => {
      if (startedRef.current) return;
      startedRef.current = true;
      ctx = new AudioConstructor();
      setStarted(true);
      const startTime = ctx.currentTime + 0.1;
      cleanupFns.push(playEngineHum(ctx, startTime));
      cleanupFns.push(playBrakeSqueal(ctx, startTime + 3.2));
      cleanupFns.push(playHornBeep(ctx, startTime + 3.45));
      cleanupFns.push(playMonkeyChatter(ctx, startTime + 3.7));
    };

    const pointerUnlock = () => {
      kickOff().catch(() => undefined);
    };

    window.addEventListener("pointerdown", pointerUnlock, { once: true });
    window.addEventListener("keydown", pointerUnlock, { once: true });

    return () => {
      window.removeEventListener("pointerdown", pointerUnlock);
      window.removeEventListener("keydown", pointerUnlock);
      cleanupFns.forEach((fn) => fn());
      ctx?.close().catch(() => undefined);
    };
  }, []);

  return started;
};

export default function Page() {
  const soundStarted = useSoundEffects();
  const triggerSound = () => {
    if (typeof window === "undefined") return;
    try {
      window.dispatchEvent(new PointerEvent("pointerdown"));
    } catch (error) {
      if (typeof document !== "undefined") {
        const event = document.createEvent("MouseEvents");
        event.initEvent("pointerdown", true, true);
        window.dispatchEvent(event);
      }
    }
  };

  return (
    <main className="page">
      <div className="scene" aria-label="Animated cartoon monkey scolding a confused pedestrian at night">
        <div className="sky" aria-hidden="true">
          <div className="stars" />
          <div className="moon" />
        </div>
        <div className="city" aria-hidden="true">
          <div className="building building-1" />
          <div className="building building-2" />
          <div className="building building-3" />
          <div className="building building-4" />
        </div>
        <div className="street">
          <div className="lane" aria-hidden="true" />
          <div className="lamp lamp-left" aria-hidden="true">
            <div className="lamp-post" />
            <div className="lamp-light" />
          </div>
          <div className="lamp lamp-right" aria-hidden="true">
            <div className="lamp-post" />
            <div className="lamp-light" />
          </div>
          <div className="car" role="img" aria-label="Cartoon monkey driver animated car">
            <div className="car-shadow" aria-hidden="true" />
            <div className="car-body">
              <div className="car-top" />
              <div className="car-window" />
              <div className="car-front-light" />
              <div className="car-back-light" />
            </div>
            <div className="wheel wheel-front" />
            <div className="wheel wheel-back" />
            <div className="monkey">
              <div className="monkey-head">
                <div className="monkey-face">
                  <div className="monkey-ear left" />
                  <div className="monkey-ear right" />
                  <div className="monkey-eye left" />
                  <div className="monkey-eye right" />
                  <div className="monkey-brow" />
                  <div className="monkey-mouth" />
                </div>
              </div>
              <div className="monkey-arm arm-left" />
              <div className="monkey-arm arm-right" />
            </div>
          </div>
          <div className="speech-bubble" aria-hidden="true">
            <span>Buddy, use the crosswalk!</span>
          </div>
          <div className="human" role="img" aria-label="Confused human wobbling across the street">
            <div className="human-head">
              <div className="human-eye left" />
              <div className="human-eye right" />
              <div className="human-mouth" />
            </div>
            <div className="human-body" />
            <div className="human-arm arm-left" />
            <div className="human-arm arm-right" />
            <div className="human-leg leg-left" />
            <div className="human-leg leg-right" />
            <div className="human-prop" />
          </div>
        </div>
      </div>
      {!soundStarted && (
        <div className="sound-tip" role="note">
          <button type="button" onClick={triggerSound}>
            Tap anywhere to let the monkey shout!
          </button>
        </div>
      )}
    </main>
  );
}
