import { useRef, useState } from 'react';
import type { AppProps } from 'next/app';
import { MotionConfig } from 'framer-motion';
import { LanguageProvider } from '@/lib/language';
import '../styles/globals.css';
import 'highlight.js/styles/github-dark.css';

import { Sound } from '@/components/ThemeToggle';

export default function MyApp({ Component, pageProps }: AppProps) {
  const audio = useRef<AudioContext>();
  const [enabled, setEnabled] = useState(false);

  function beep(frequency: number) {
    const ctx = audio.current;
    if (!ctx) return;
    const tone = ctx.createOscillator();
    const volume = ctx.createGain();
    tone.type = 'square';
    tone.frequency.value = frequency;
    volume.gain.value = 0.025;
    volume.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.09);
    tone.connect(volume).connect(ctx.destination);
    tone.start();
    tone.stop(ctx.currentTime + 0.1);
  }

  function toggle() {
    if (!enabled) {
      if (!window.AudioContext) return;
      audio.current ??= new AudioContext();
      void audio.current.resume();
      beep(880);
    }
    setEnabled(!enabled);
  }

  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <Sound.Provider value={{ enabled, toggle }}>
          <div onClickCapture={event => {
            if (!enabled || !(event.target instanceof Element)) return;
            const key = event.target.closest('a,button,summary');
            if (key) beep(key.closest('nav') ? 740 : 494);
          }}>
            <Component {...pageProps} />
          </div>
        </Sound.Provider>
      </MotionConfig>
    </LanguageProvider>
  );
}
