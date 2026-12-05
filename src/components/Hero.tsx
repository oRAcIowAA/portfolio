"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, ChevronRight } from "lucide-react";
import GreetingBadge from "@/components/GreetingBadge";
import TextScramble from "@/components/TextScramble";

// ─── Particle Background ─────────────────────────────────────────────────────
interface Particle {
  id: number; x: number; y: number;
  size: number; speedX: number; speedY: number; opacity: number;
}

function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let animId: number;
    const particles: Particle[] = [];
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);
    for (let i = 0; i < 80; i++) {
      particles.push({
        id: i, x: Math.random() * canvas.width, y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5, speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.4, opacity: Math.random() * 0.5 + 0.1,
      });
    }
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const isLight = document.documentElement.classList.contains("light");
      ctx.strokeStyle = isLight ? "rgba(79,114,255,0.06)" : "rgba(79,114,255,0.04)";
      ctx.lineWidth = 1;
      const gs = 64;
      for (let x = 0; x <= canvas.width; x += gs) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke(); }
      for (let y = 0; y <= canvas.height; y += gs) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke(); }
      particles.forEach((p) => {
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(79,114,255,${p.opacity})`; ctx.fill();
        p.x += p.speedX; p.y += p.speedY;
        if (p.x < 0) p.x = canvas.width; if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height; if (p.y > canvas.height) p.y = 0;
      });
      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach((p2) => {
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
          if (dist < 120) {
            ctx.beginPath(); ctx.strokeStyle = `rgba(79,114,255,${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5; ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
          }
        });
      });
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
}

// ─── Floating Code Snippet ────────────────────────────────────────────────────
const codeLines = [
  "const developer = {",
  '  name: "OWEN CHRISTIAN T. ROBAS",',
  '  role: "Full-Stack Developer",',
  '  skills: ["PHP", "Laravel", "Flutter"],',
  '  passion: "Reliable software",',
  "};",
];

function FloatingCode() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 2.2 }}
      className="hidden xl:block absolute right-12 top-1/2 -translate-y-1/2 glass-card rounded-2xl p-5 font-mono text-sm w-80 shadow-2xl"
    >
      <div className="flex items-center gap-2 mb-4">
        <div className="w-3 h-3 rounded-full bg-red-500/70" />
        <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
        <div className="w-3 h-3 rounded-full bg-green-500/70" />
        <span className="ml-2 text-text-muted text-xs">portfolio.ts</span>
      </div>
      {codeLines.map((line, i) => (
        <motion.p key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2.4 + i * 0.1 }} className="text-text-secondary leading-7">
          {line.includes('"') ? (
            <>
              <span className="text-text-secondary">{line.split('"')[0]}</span>
              {line.split('"').slice(1).map((part, j) => (
                <span key={j}>
                  {j % 2 === 0
                    ? <span className="text-[#10b981]">&quot;{part}&quot;</span>
                    : <span className="text-text-secondary">{part}</span>}
                </span>
              ))}
            </>
          ) : (
            <span className={line.startsWith("const") ? "text-[#4f72ff]" : "text-text-secondary"}>
              {line}
            </span>
          )}
        </motion.p>
      ))}
    </motion.div>
  );
}

// ─── Slide-up wrapper (preserves existing motion, wraps TextScramble) ─────────
interface ScrambleLine {
  text: string;
  className?: string;
  sizeClass: string;
  delay: number;           // slide-up delay (framer)
  scrambleDelay: number;   // scramble start delay (ms)
  speed?: number;
  lockRate?: number;
}

function HeroScrambleLine({
  text, className = "", sizeClass, delay, scrambleDelay, speed = 38, lockRate = 1,
}: ScrambleLine) {
  return (
    <motion.span
      className={`block leading-none tracking-wider uppercase ${sizeClass} ${className}`}
      style={{ fontFamily: "'Bebas Neue', Impact, sans-serif" }}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <TextScramble
        text={text}
        delay={scrambleDelay}
        speed={speed}
        lockRate={lockRate}
        immediate
      />
    </motion.span>
  );
}

// ─── Main Hero ────────────────────────────────────────────────────────────────
export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ perspective: "1200px" }}
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-background" />
      <div
        className="absolute inset-0 bg-gradient-radial from-[rgba(79,114,255,0.08)] via-transparent to-transparent"
        style={{ backgroundPosition: "50% 0%", backgroundSize: "100% 60%" }}
      />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#8b5cf6]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#06b6d4]/5 rounded-full blur-3xl pointer-events-none" />
      <AnimatedBackground />
      <FloatingCode />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16">
        <div className="max-w-3xl">

          {/* Greeting badge */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <GreetingBadge />
          </motion.div>

          {/* ── HEADLINE ── */}
          <h1 className="mb-6 leading-none">
            {/* "Hi, I'm" label */}
            <motion.span
              className="block text-xl md:text-2xl font-medium text-text-secondary tracking-wide mb-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              Hi, I&apos;m
            </motion.span>

            {/* NAME */}
            <HeroScrambleLine
              text="OWEN CHRISTIAN"
              sizeClass="text-[clamp(3.5rem,12vw,9rem)] mb-1"
              className="gradient-text"
              delay={0.22}
              scrambleDelay={300}
              speed={32}
              lockRate={1}
            />

            {/* I BUILD */}
            <HeroScrambleLine
              text="I BUILD"
              sizeClass="text-[clamp(3rem,9vw,7rem)]"
              className="text-text-primary"
              delay={0.40}
              scrambleDelay={700}
              speed={38}
              lockRate={1}
            />

            {/* RELIABLE SYSTEMS */}
            <HeroScrambleLine
              text="RELIABLE SYSTEMS"
              sizeClass="text-[clamp(3rem,9vw,7rem)]"
              className="gradient-text-emerald"
              delay={0.56}
              scrambleDelay={1050}
              speed={36}
              lockRate={1}
            />

            {/* & APPLICATIONS. */}
            <HeroScrambleLine
              text="& APPLICATIONS."
              sizeClass="text-[clamp(2.5rem,8vw,6rem)] mt-1"
              className="text-text-primary"
              delay={0.72}
              scrambleDelay={1500}
              speed={34}
              lockRate={1}
            />
          </h1>

          {/* Sub-headline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.3 }}
            className="text-lg text-text-secondary max-w-xl leading-relaxed mb-10"
          >
            I specialize in{" "}
            <span className="text-text-primary font-semibold">
              PHP, Laravel, and Flutter
            </span>{" "}
            development, building database-driven applications and managing reliable IT and network infrastructures.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.45 }}
            className="flex flex-wrap items-center gap-4"
          >
            <a href="#projects" id="hero-view-projects" className="btn-primary flex items-center gap-2">
              View My Systems <ChevronRight size={16} />
            </a>
            <a
              href="/RESUME%20updated%202026.pdf"
              download="Owen_Robas_Resume.pdf"
              id="hero-download-resume"
              className="btn-secondary flex items-center gap-2"
            >
              <Download size={16} /> Download Resume
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.65 }}
            className="flex flex-wrap items-center gap-8 mt-14 pt-8 border-t border-border/60"
          >
            {[
              { value: "1+", label: "Year of Experience" },
              { value: "3+", label: "Core Systems Built" },
              { value: "12+", label: "Technologies Mastered" },
            ].map((stat) => (
              <div key={stat.label}>
                <p
                  className="gradient-text leading-none mb-1"
                  style={{
                    fontFamily: "'Bebas Neue', Impact, sans-serif",
                    fontSize: "clamp(2rem,5vw,3.5rem)",
                    letterSpacing: "0.05em",
                  }}
                >
                  {stat.value}
                </p>
                <p className="text-sm text-text-muted">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted"
      >
        <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}>
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
