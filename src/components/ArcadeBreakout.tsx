import { useLanguage } from '@/lib/language';
import React, { useCallback, useEffect, useRef, useState } from 'react';

type GameMode = 'brick' | 'rally';
type GameStatus = 'ready' | 'playing' | 'paused' | 'won' | 'gameover';

interface Brick {
  x: number;
  y: number;
  w: number;
  h: number;
  hp: number;
  maxHp: number;
  label: string;
  color: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
}

interface Bumper {
  x: number;
  y: number;
  r: number;
  vx: number;
  color: string;
  label: string;
  pulse: number;
}

const LOGICAL_W = 720;
const LOGICAL_H = 380;
const PADDLE_H = 14;
const PADDLE_Y = LOGICAL_H - 34;
const BALL_R = 8;

const BRICK_ROWS: { color: string; labels: string[]; hp: number }[] = [
  { color: '#F43F5E', labels: ['GC', 'DRAW', 'LOCK', 'SPIKE', 'ALLOC', 'LEAK', 'SYNC', 'LAG'], hp: 2 },
  { color: '#F59E0B', labels: ['LOD', 'BATCH', 'MESH', 'RIG', 'BONE', 'TEX', 'MIP', 'UV'], hp: 1 },
  { color: '#3B82F6', labels: ['UGUI', 'MASK', 'FONT', 'RAY', 'CLIP', 'POOL', 'CFG', 'LUA'], hp: 1 },
  { color: '#10B981', labels: ['60FPS', 'ECS', 'JOB', 'SIMD', 'IL2CPP', 'AOT', 'CI', 'SHIP'], hp: 1 },
];

const BEST_SCORE_KEY = 'simplypioner_arcade_best_v1';

function createBricks(): Brick[] {
  const bricks: Brick[] = [];
  const cols = 8;
  const padX = 24;
  const gap = 8;
  const topOffset = 52;
  const brickW = (LOGICAL_W - padX * 2 - gap * (cols - 1)) / cols;
  const brickH = 26;

  BRICK_ROWS.forEach((row, rIdx) => {
    for (let c = 0; c < cols; c += 1) {
      bricks.push({
        x: padX + c * (brickW + gap),
        y: topOffset + rIdx * (brickH + gap),
        w: brickW,
        h: brickH,
        hp: row.hp,
        maxHp: row.hp,
        label: row.labels[c % row.labels.length],
        color: row.color,
      });
    }
  });
  return bricks;
}

function createBumpers(): Bumper[] {
  return [
    { x: 180, y: 120, r: 26, vx: 90, color: '#F43F5E', label: '+25', pulse: 0 },
    { x: 360, y: 175, r: 30, vx: -115, color: '#F59E0B', label: '+50', pulse: 0 },
    { x: 540, y: 120, r: 26, vx: 85, color: '#10B981', label: '+25', pulse: 0 },
  ];
}

const ArcadeBreakout = () => {
  const { t } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mode, setMode] = useState<GameMode>('brick');
  const [status, setStatus] = useState<GameStatus>('ready');
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [lives, setLives] = useState(3);
  const [fpsDisplay, setFpsDisplay] = useState(60);

  const stateRef = useRef({
    mode: 'brick' as GameMode,
    status: 'ready' as GameStatus,
    score: 0,
    bestScore: 0,
    combo: 0,
    lives: 3,
    paddleX: LOGICAL_W / 2 - 58,
    paddleW: 116,
    ballX: LOGICAL_W / 2,
    ballY: PADDLE_Y - BALL_R - 2,
    ballVx: 230,
    ballVy: -275,
    bricks: createBricks(),
    bumpers: createBumpers(),
    particles: [] as Particle[],
    keys: { left: false, right: false },
    pointerActive: false,
    pointerX: LOGICAL_W / 2,
    flashTimer: 0,
  });

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(BEST_SCORE_KEY);
      if (stored) {
        const parsed = parseInt(stored, 10);
        if (!Number.isNaN(parsed) && parsed > 0) {
          setBestScore(parsed);
          stateRef.current.bestScore = parsed;
        }
      }
    } catch {
      // ignore storage errors in restricted environments
    }
  }, []);

  const syncBestScore = useCallback((candidate: number) => {
    if (candidate > stateRef.current.bestScore) {
      stateRef.current.bestScore = candidate;
      setBestScore(candidate);
      try {
        window.localStorage.setItem(BEST_SCORE_KEY, String(candidate));
      } catch {
        // ignore
      }
    }
  }, []);

  const resetGame = useCallback(
    (nextMode?: GameMode, autoStart = false) => {
      const targetMode = nextMode ?? stateRef.current.mode;
      const st = stateRef.current;
      st.mode = targetMode;
      st.status = autoStart ? 'playing' : 'ready';
      st.score = 0;
      st.combo = 0;
      st.lives = 3;
      st.paddleW = targetMode === 'brick' ? 116 : 128;
      st.paddleX = (LOGICAL_W - st.paddleW) / 2;
      st.ballX = LOGICAL_W / 2;
      st.ballY = PADDLE_Y - BALL_R - 2;
      const dir = Math.random() > 0.5 ? 1 : -1;
      st.ballVx = dir * (215 + Math.random() * 45);
      st.ballVy = -280;
      st.bricks = createBricks();
      st.bumpers = createBumpers();
      st.particles = [];
      st.flashTimer = 0;

      setMode(targetMode);
      setStatus(st.status);
      setScore(0);
      setCombo(0);
      setLives(3);
    },
    []
  );

  const togglePlayPause = useCallback(() => {
    const st = stateRef.current;
    if (st.status === 'ready') {
      st.status = 'playing';
      setStatus('playing');
    } else if (st.status === 'playing') {
      st.status = 'paused';
      setStatus('paused');
    } else if (st.status === 'paused') {
      st.status = 'playing';
      setStatus('playing');
    } else {
      resetGame(st.mode, true);
    }
  }, [resetGame]);

  const spawnParticles = (x: number, y: number, color: string, count = 10) => {
    const st = stateRef.current;
    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const speed = 70 + Math.random() * 170;
      st.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 3 + Math.random() * 4,
        color,
        life: 0.45 + Math.random() * 0.25,
      });
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        stateRef.current.keys.left = true;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        stateRef.current.keys.right = true;
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        stateRef.current.keys.left = false;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        stateRef.current.keys.right = false;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastTime = performance.now();
    let frameCounter = 0;
    let fpsAccumulator = 0;

    const setupDpr = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = LOGICAL_W * dpr;
      const targetH = LOGICAL_H * dpr;
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setupDpr();

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.033);
      lastTime = now;
      frameCounter += 1;
      fpsAccumulator += dt;
      if (fpsAccumulator >= 0.5) {
        setFpsDisplay(Math.min(120, Math.max(30, Math.round(frameCounter / fpsAccumulator))));
        frameCounter = 0;
        fpsAccumulator = 0;
      }

      const st = stateRef.current;

      // Update paddle
      const paddleSpeed = 480;
      if (st.keys.left) st.paddleX -= paddleSpeed * dt;
      if (st.keys.right) st.paddleX += paddleSpeed * dt;
      if (st.pointerActive) {
        const target = st.pointerX - st.paddleW / 2;
        st.paddleX += (target - st.paddleX) * Math.min(1, dt * 22);
      }
      st.paddleX = Math.max(12, Math.min(LOGICAL_W - st.paddleW - 12, st.paddleX));

      if (st.status === 'ready') {
        st.ballX = st.paddleX + st.paddleW / 2;
        st.ballY = PADDLE_Y - BALL_R - 2;
      }

      if (st.status === 'playing') {
        st.ballX += st.ballVx * dt;
        st.ballY += st.ballVy * dt;

        // Walls
        if (st.ballX - BALL_R < 10) {
          st.ballX = 10 + BALL_R;
          st.ballVx = Math.abs(st.ballVx);
        } else if (st.ballX + BALL_R > LOGICAL_W - 10) {
          st.ballX = LOGICAL_W - 10 - BALL_R;
          st.ballVx = -Math.abs(st.ballVx);
        }
        if (st.ballY - BALL_R < 10) {
          st.ballY = 10 + BALL_R;
          st.ballVy = Math.abs(st.ballVy);
        }

        // Paddle collision
        if (
          st.ballVy > 0 &&
          st.ballY + BALL_R >= PADDLE_Y &&
          st.ballY - BALL_R <= PADDLE_Y + PADDLE_H &&
          st.ballX >= st.paddleX - BALL_R &&
          st.ballX <= st.paddleX + st.paddleW + BALL_R
        ) {
          const hitRatio = ((st.ballX - (st.paddleX + st.paddleW / 2)) / (st.paddleW / 2));
          const clamped = Math.max(-1, Math.min(1, hitRatio));
          const speed = Math.min(470, Math.hypot(st.ballVx, st.ballVy) * 1.025);
          const angle = clamped * (Math.PI * 0.36);
          st.ballVx = Math.sin(angle) * speed;
          st.ballVy = -Math.cos(angle) * speed;
          st.ballY = PADDLE_Y - BALL_R - 1;
          spawnParticles(st.ballX, PADDLE_Y, '#34D399', 6);

          if (st.mode === 'rally') {
            st.combo += 1;
            st.score += 10 * Math.min(5, Math.max(1, Math.floor(st.combo / 2) + 1));
            setCombo(st.combo);
            setScore(st.score);
            syncBestScore(st.score);
          }
        }

        // Mode-specific collisions
        if (st.mode === 'brick') {
          for (let i = st.bricks.length - 1; i >= 0; i -= 1) {
            const b = st.bricks[i];
            if (
              st.ballX + BALL_R > b.x &&
              st.ballX - BALL_R < b.x + b.w &&
              st.ballY + BALL_R > b.y &&
              st.ballY - BALL_R < b.y + b.h
            ) {
              const overlapLeft = st.ballX + BALL_R - b.x;
              const overlapRight = b.x + b.w - (st.ballX - BALL_R);
              const overlapTop = st.ballY + BALL_R - b.y;
              const overlapBottom = b.y + b.h - (st.ballY - BALL_R);
              const minX = Math.min(overlapLeft, overlapRight);
              const minY = Math.min(overlapTop, overlapBottom);
              if (minX < minY) {
                st.ballVx = -st.ballVx;
              } else {
                st.ballVy = -st.ballVy;
              }

              b.hp -= 1;
              st.combo += 1;
              const points = (b.hp <= 0 ? 20 : 10) + Math.min(30, st.combo * 2);
              st.score += points;
              spawnParticles(b.x + b.w / 2, b.y + b.h / 2, b.color, b.hp <= 0 ? 12 : 6);
              if (b.hp <= 0) {
                st.bricks.splice(i, 1);
              }
              setScore(st.score);
              setCombo(st.combo);
              syncBestScore(st.score);
              break;
            }
          }

          if (st.bricks.length === 0) {
            st.status = 'won';
            setStatus('won');
            syncBestScore(st.score + 200);
            st.score += 200;
            setScore(st.score);
          }
        } else {
          // Rally mode moving bumpers
          for (const bumper of st.bumpers) {
            bumper.x += bumper.vx * dt;
            if (bumper.x - bumper.r < 28 || bumper.x + bumper.r > LOGICAL_W - 28) {
              bumper.vx = -bumper.vx;
            }
            if (bumper.pulse > 0) bumper.pulse = Math.max(0, bumper.pulse - dt * 4);

            const dx = st.ballX - bumper.x;
            const dy = st.ballY - bumper.y;
            const dist = Math.hypot(dx, dy);
            const minDist = BALL_R + bumper.r;
            if (dist < minDist && dist > 0.001) {
              const nx = dx / dist;
              const ny = dy / dist;
              st.ballX = bumper.x + nx * (minDist + 1);
              st.ballY = bumper.y + ny * (minDist + 1);
              const speed = Math.min(480, Math.hypot(st.ballVx, st.ballVy) * 1.04);
              st.ballVx = nx * speed;
              st.ballVy = ny * speed;
              bumper.pulse = 1;
              st.combo += 1;
              const bonus = bumper.label === '+50' ? 50 : 25;
              st.score += bonus + st.combo * 5;
              spawnParticles(bumper.x + nx * bumper.r, bumper.y + ny * bumper.r, bumper.color, 12);
              setCombo(st.combo);
              setScore(st.score);
              syncBestScore(st.score);
            }
          }
        }

        // Bottom miss
        if (st.ballY - BALL_R > LOGICAL_H) {
          st.lives -= 1;
          st.combo = 0;
          st.flashTimer = 0.25;
          setLives(st.lives);
          setCombo(0);

          if (st.lives <= 0) {
            st.status = 'gameover';
            setStatus('gameover');
          } else {
            st.status = 'ready';
            setStatus('ready');
            st.ballX = st.paddleX + st.paddleW / 2;
            st.ballY = PADDLE_Y - BALL_R - 2;
            st.ballVx = (Math.random() > 0.5 ? 1 : -1) * 230;
            st.ballVy = -275;
          }
        }
      }

      // Particles
      for (let i = st.particles.length - 1; i >= 0; i -= 1) {
        const p = st.particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 260 * dt;
        p.life -= dt;
        if (p.life <= 0) st.particles.splice(i, 1);
      }

      if (st.flashTimer > 0) {
        st.flashTimer = Math.max(0, st.flashTimer - dt);
      }

      // === Render Frame ===
      ctx.fillStyle = '#121521';
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

      // Subtle arena grid
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.1)';
      ctx.lineWidth = 1;
      for (let gx = 36; gx < LOGICAL_W; gx += 36) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, LOGICAL_H);
        ctx.stroke();
      }
      for (let gy = 36; gy < LOGICAL_H; gy += 36) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(LOGICAL_W, gy);
        ctx.stroke();
      }

      // Arena inner border
      ctx.strokeStyle = st.flashTimer > 0 ? '#F43F5E' : '#334155';
      ctx.lineWidth = 3;
      ctx.strokeRect(8, 8, LOGICAL_W - 16, LOGICAL_H - 16);

      // Top status watermark inside canvas
      ctx.fillStyle = 'rgba(148, 163, 184, 0.55)';
      ctx.font = '700 11px ui-monospace, SFMono-Regular, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(
        st.mode === 'brick' ? t('MODE: UNITY FRAME OPTIMIZER', '模式：UNITY 帧率优化') : t('MODE: ENERGY BUMPER RALLY', '模式：能量弹射'),
        22,
        30
      );
      ctx.textAlign = 'right';
      ctx.fillText(`HP ${'♥'.repeat(Math.max(0, st.lives))}${'♡'.repeat(Math.max(0, 3 - st.lives))}`, LOGICAL_W - 22, 30);

      // Draw bricks or bumpers
      if (st.mode === 'brick') {
        for (const b of st.bricks) {
          ctx.fillStyle = '#090B11';
          ctx.fillRect(b.x + 2, b.y + 2, b.w, b.h);
          ctx.fillStyle = b.hp === 1 && b.maxHp === 2 ? '#FB7185' : b.color;
          ctx.fillRect(b.x, b.y, b.w, b.h);
          ctx.strokeStyle = '#0B0E17';
          ctx.lineWidth = 2;
          ctx.strokeRect(b.x, b.y, b.w, b.h);

          ctx.fillStyle = '#0E1017';
          ctx.font = '800 11px ui-monospace, SFMono-Regular, monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(b.label, b.x + b.w / 2, b.y + b.h / 2 + 0.5);
        }
      } else {
        for (const bumper of st.bumpers) {
          const r = bumper.r + bumper.pulse * 6;
          ctx.beginPath();
          ctx.arc(bumper.x, bumper.y, r, 0, Math.PI * 2);
          ctx.fillStyle = bumper.color;
          ctx.fill();
          ctx.lineWidth = 3;
          ctx.strokeStyle = '#FAF7F2';
          ctx.stroke();

          ctx.fillStyle = '#0E1017';
          ctx.font = '900 13px ui-monospace, SFMono-Regular, monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(bumper.label, bumper.x, bumper.y + 0.5);
        }
      }

      // Paddle
      ctx.fillStyle = '#34D399';
      ctx.fillRect(st.paddleX, PADDLE_Y, st.paddleW, PADDLE_H);
      ctx.strokeStyle = '#FAF7F2';
      ctx.lineWidth = 2;
      ctx.strokeRect(st.paddleX, PADDLE_Y, st.paddleW, PADDLE_H);

      // Ball
      ctx.beginPath();
      ctx.arc(st.ballX, st.ballY, BALL_R, 0, Math.PI * 2);
      ctx.fillStyle = '#FBBF24';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#FAF7F2';
      ctx.stroke();

      // Particles
      for (const p of st.particles) {
        ctx.globalAlpha = Math.max(0, Math.min(1, p.life * 2));
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
      }
      ctx.globalAlpha = 1;

      // Overlay messages for non-playing states
      if (st.status !== 'playing') {
        ctx.fillStyle = 'rgba(14, 16, 23, 0.56)';
        ctx.fillRect(140, 146, LOGICAL_W - 280, 92);
        ctx.strokeStyle = '#34D399';
        ctx.lineWidth = 2;
        ctx.strokeRect(140, 146, LOGICAL_W - 280, 92);

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#FAF7F2';
        ctx.font = '800 20px system-ui, -apple-system, sans-serif';
        const titleText =
          st.status === 'ready'
            ? t('Click the canvas or select Start to launch', '点击画布或「开始游戏」发球')
            : st.status === 'paused'
            ? t('Game paused', '游戏已暂停')
            : st.status === 'won'
            ? t('Stage clear! All bottlenecks removed', '性能瓶颈全部清空！')
            : t('Frame rate critical · Game over', '帧率告急 · 游戏结束');
        ctx.fillText(titleText, LOGICAL_W / 2, 180, LOGICAL_W - 310);

        ctx.fillStyle = '#94A3B8';
        ctx.font = '600 12px ui-monospace, SFMono-Regular, monospace';
        ctx.fillText(t('MOUSE / TOUCH DRAG OR A-D / ←-→ KEYS', '鼠标 / 手指拖动，或按 A/D / ←/→'), LOGICAL_W / 2, 212);
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [syncBestScore, t]);

  const updatePointer = (clientX: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0) return;
    const normalized = ((clientX - rect.left) / rect.width) * LOGICAL_W;
    stateRef.current.pointerActive = true;
    stateRef.current.pointerX = normalized;
  };

  return (
    <div
      className="arcade-card overflow-hidden bg-[var(--bg-secondary)]"
      onKeyDown={(e) => {
        if (e.key === ' ') {
          e.preventDefault();
          togglePlayPause();
        }
      }}
      tabIndex={0}
      aria-label={t('Unity performance arcade game', 'Unity 性能街机互动小游戏')}
    >
      {/* Top Cabinet Bar */}
      <div className="px-4 sm:px-6 py-3.5 border-b-2 border-[var(--border-ink)] bg-[#14141A] text-[#FAF7F2] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#F43F5E]" />
            <span className="w-3 h-3 rounded-full bg-[#FBBF24]" />
            <span className="w-3 h-3 rounded-full bg-[#34D399]" />
          </span>
          <span className="font-mono text-xs sm:text-sm font-bold tracking-wider">
            {t('ARCADE LAB · ZERO-DEP CANVAS ENGINE', '街机实验室 · 零依赖 CANVAS 引擎')}
          </span>
        </div>

        {/* Mode Switcher */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => resetGame('brick', false)}
            className={`px-3 py-1 rounded-lg font-mono text-xs font-bold border transition-colors ${
              mode === 'brick'
                ? 'bg-[#34D399] text-[#14141A] border-[#FAF7F2]'
                : 'bg-white/10 text-[#D6DAE8] border-white/20 hover:bg-white/20'
            }`}
          >
            {t('Brick Breakout', '砖块突围')}
          </button>
          <button
            type="button"
            onClick={() => resetGame('rally', false)}
            className={`px-3 py-1 rounded-lg font-mono text-xs font-bold border transition-colors ${
              mode === 'rally'
                ? 'bg-[#FBBF24] text-[#14141A] border-[#FAF7F2]'
                : 'bg-white/10 text-[#D6DAE8] border-white/20 hover:bg-white/20'
            }`}
          >
            {t('Pixel Rally', '像素弹射')}
          </button>
        </div>
      </div>

      {/* Live HUD Strip */}
      <div className="px-4 sm:px-6 py-3 border-b-2 border-[var(--border-ink)] bg-[var(--bg-tertiary)] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 font-mono text-xs font-bold">
          <span className="px-2.5 py-1 rounded-lg border-2 border-[var(--border-ink)] bg-[var(--bg-secondary)]">
            {t('SCORE', '得分')} <strong className="text-[var(--accent-primary)] ml-1">{score}</strong>
          </span>
          <span className="px-2.5 py-1 rounded-lg border-2 border-[var(--border-ink)] bg-[var(--bg-secondary)]">
            {t('BEST', '最高分')} <strong className="text-[var(--accent-amber)] ml-1">{bestScore}</strong>
          </span>
          <span className="px-2.5 py-1 rounded-lg border-2 border-[var(--border-ink)] bg-[var(--bg-secondary)]">
            {t('COMBO', '连击')} <strong className="text-[var(--accent-cobalt)] ml-1">x{Math.max(1, combo)}</strong>
          </span>
          <span className="hidden sm:inline-flex px-2.5 py-1 rounded-lg border-2 border-[var(--border-ink)] bg-[var(--bg-secondary)]">
            FPS <strong className="text-[var(--accent-primary)] ml-1">{fpsDisplay}</strong>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={togglePlayPause}
            className="px-3.5 py-1.5 rounded-lg border-2 border-[var(--border-ink)] bg-[#14141A] text-[#FAF7F2] dark:bg-[#34D399] dark:text-[#0B1914] font-bold text-xs shadow-[2px_2px_0_0_var(--shadow-ink)] hover:-translate-y-0.5 transition-transform"
          >
            {status === 'playing'
              ? t('Pause', '暂停')
              : status === 'paused'
              ? t('Resume', '继续')
              : status === 'ready'
              ? t('Start game', '开始游戏')
              : t('Play again', '再来一局')}
          </button>
          <button
            type="button"
            onClick={() => resetGame(mode, false)}
            className="px-3.5 py-1.5 rounded-lg border-2 border-[var(--border-ink)] bg-[var(--bg-secondary)] text-[var(--text-primary)] font-bold text-xs shadow-[2px_2px_0_0_var(--shadow-ink)] hover:-translate-y-0.5 transition-transform"
          >
            {t('Reset', '重置')}
          </button>
        </div>
      </div>

      {/* Canvas Stage */}
      <div className="p-3 sm:p-5 bg-[#0B0D14]">
        <div className="relative w-full max-w-[720px] mx-auto aspect-[720/380] rounded-xl overflow-hidden border-2 border-[#334155]">
          <canvas
            ref={canvasRef}
            onPointerMove={(e) => updatePointer(e.clientX)}
            onPointerDown={(e) => {
              updatePointer(e.clientX);
              if (stateRef.current.status === 'ready') {
                stateRef.current.status = 'playing';
                setStatus('playing');
              } else if (stateRef.current.status === 'won' || stateRef.current.status === 'gameover') {
                resetGame(stateRef.current.mode, true);
              }
            }}
            onPointerLeave={() => {
              stateRef.current.pointerActive = false;
            }}
            className="w-full h-full block cursor-pointer select-none"
            style={{ touchAction: 'none' }}
          />
        </div>
        <p className="mt-3 text-center font-mono text-[11px] sm:text-xs text-[#94A3B8]">
          {t('Move the paddle with a mouse, drag it on a touchscreen, or use A/D or the arrow keys. Scroll the page outside the canvas.', '操作说明：鼠标移动 / 手机触屏拖动挡板，或使用键盘 A/D、←/→；画布外区域可正常滚动页面。')}
        </p>
      </div>
    </div>
  );
};

export default ArcadeBreakout;
