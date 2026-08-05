"use client";

import { useEffect, useRef, useState } from "react";

/* ============================================
   EDIT THESE TO PERSONALIZE
   ============================================ */
const HER_NAME = "Rakxya";

// The page stays locked behind a countdown until this exact moment (local time),
// then unlocks itself automatically. Format: "YYYY-MM-DDTHH:MM:SS"
const BIRTHDAY_DATE = "2026-08-06T00:00:00";

const LOVE_LETTER = `My dearest ${HER_NAME},

Another year of you in the world means another year the rest of us get to be a little luckier than we deserve.

I don't say it enough, so let me say it slowly today: you make ordinary days feel like something worth remembering. Your laugh is still my favorite sound. Your bad days still make me want to fix the whole world for you. Your good days make everything feel possible.

I hope this year gives you everything you're quietly hoping for, and a few things you haven't even thought to wish for yet.

Happy birthday, love. I'm so glad I get to be here for this one too.`;

const WISH_MESSAGE = (
  <>
    Whatever you wished for — I hope it&apos;s already coming true.
    <br />
    And if it&apos;s about us, I already said yes.
  </>
);

// To use a real photo, set this to an image path in /public, e.g. "/us.jpg".
// Leave as null to keep the placeholder frame.
const PHOTO_SRC: string | null = "/10811.jpg";

/* ============================================ */

type Drift = {
  id: number;
  left: number;
  size: number;
  driftX: number;
  duration: number;
  delay: number;
  glyph: string;
};

type BurstHeart = {
  id: number;
  bx: number;
  by: number;
  delay: number;
};

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
};

function getTimeLeft(target: number): TimeLeft {
  const diff = target - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  const seconds = Math.floor(diff / 1000) % 60;
  const minutes = Math.floor(diff / (1000 * 60)) % 60;
  const hours = Math.floor(diff / (1000 * 60 * 60)) % 24;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  return { days, hours, minutes, seconds, done: false };
}

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

export default function BirthdayPage() {
  /* ---- gate / countdown ---- */
  const [mounted, setMounted] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [celebrate, setCelebrate] = useState(false);
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setMounted(true);
    const target = new Date(BIRTHDAY_DATE).getTime();

    const params = new URLSearchParams(window.location.search);
    if (params.get("preview") === "1") {
      setUnlocked(true);
      return;
    }

    const initial = getTimeLeft(target);
    setTimeLeft(initial);
    if (initial.done) {
      setUnlocked(true);
      return;
    }

    const interval = setInterval(() => {
      const t = getTimeLeft(target);
      setTimeLeft(t);
      if (t.done) {
        clearInterval(interval);
        setCelebrate(true);
        setTimeout(() => {
          setUnlocked(true);
          setCelebrate(false);
        }, 2200);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  /* ---- ambient drift ---- */
  const [drifts, setDrifts] = useState<Drift[]>([]);

  useEffect(() => {
    const glyphs = ["♥", "❀", "✿"];
    const count = window.innerWidth < 640 ? 10 : 18;
    const items: Drift[] = Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 10 + Math.random() * 16,
      driftX: Math.random() * 120 - 60,
      duration: 10 + Math.random() * 10,
      delay: Math.random() * 14,
      glyph: glyphs[Math.floor(Math.random() * glyphs.length)],
    }));
    setDrifts(items);
  }, []);

  /* ---- envelope / letter ---- */
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [showSignature, setShowSignature] = useState(false);

  function openEnvelope() {
    if (envelopeOpen) return;
    setEnvelopeOpen(true);
  }

  useEffect(() => {
    if (!envelopeOpen) return;
    let i = 0;
    let cancelled = false;
    const startDelay = setTimeout(function begin() {
      function step() {
        if (cancelled) return;
        if (i <= LOVE_LETTER.length) {
          setTyped(LOVE_LETTER.slice(0, i));
          i++;
          setTimeout(step, 10 + Math.random() * 18);
        } else {
          setTimeout(() => setShowSignature(true), 300);
        }
      }
      step();
    }, 700);
    return () => {
      cancelled = true;
      clearTimeout(startDelay);
    };
  }, [envelopeOpen]);

  /* ---- photo reveal ---- */
  const [photoRevealed, setPhotoRevealed] = useState(false);

  /* ---- cake / candles ---- */
  const [blownOut, setBlownOut] = useState(false);
  const [showWish, setShowWish] = useState(false);
  const [hearts, setHearts] = useState<BurstHeart[]>([]);
  const [smokePuffs, setSmokePuffs] = useState<number[]>([]);
  const heartIdRef = useRef(0);

  function blowOutCandles() {
    if (blownOut) return;
    setBlownOut(true);
    setSmokePuffs([0, 1, 2, 3]);

    const newHearts: BurstHeart[] = [];
    for (let i = 0; i < 14; i++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = 60 + Math.random() * 90;
      heartIdRef.current += 1;
      newHearts.push({
        id: heartIdRef.current,
        bx: Math.cos(angle) * dist,
        by: Math.sin(angle) * dist - 40,
        delay: Math.random() * 0.15,
      });
    }
    setHearts(newHearts);
    setTimeout(() => setHearts([]), 1400);
    setTimeout(() => setSmokePuffs([]), 1800);
    setTimeout(() => setShowWish(true), 500);
  }

  const showGate = mounted && !unlocked;

  return (
    <div className="page">
      {/* ============ COUNTDOWN GATE ============ */}
      {mounted && (
        <div className={`gate ${unlocked ? "gate-hidden" : ""}`} aria-hidden={unlocked}>
          <div className="gate-flame" />
          <span className="gate-eyebrow">something&apos;s waiting for you</span>
          <h2 className="gate-name">{HER_NAME}</h2>

          {!celebrate && timeLeft && !timeLeft.done && (
            <>
              <div className="gate-sub">unlocks at midnight, on your day</div>
              <div className="gate-countdown">
                <div className="gate-unit">
                  <span className="gate-num">{timeLeft.days}</span>
                  <span className="gate-label">days</span>
                </div>
                <span className="gate-colon">:</span>
                <div className="gate-unit">
                  <span className="gate-num">{pad(timeLeft.hours)}</span>
                  <span className="gate-label">hrs</span>
                </div>
                <span className="gate-colon">:</span>
                <div className="gate-unit">
                  <span className="gate-num">{pad(timeLeft.minutes)}</span>
                  <span className="gate-label">min</span>
                </div>
                <span className="gate-colon">:</span>
                <div className="gate-unit">
                  <span className="gate-num">{pad(timeLeft.seconds)}</span>
                  <span className="gate-label">sec</span>
                </div>
              </div>
            </>
          )}

          {celebrate && (
            <div className="gate-celebrate">it&apos;s here 🎉</div>
          )}
        </div>
      )}

      {/* ============ MAIN CONTENT ============ */}
      <div className="ambient" aria-hidden="true">
        {drifts.map((d) => (
          <span
            key={d.id}
            className="drift"
            style={
              {
                left: `${d.left}vw`,
                fontSize: `${d.size}px`,
                animationDuration: `${d.duration}s`,
                animationDelay: `${d.delay}s`,
                "--drift-x": `${d.driftX}px`,
              } as React.CSSProperties
            }
          >
            {d.glyph}
          </span>
        ))}
      </div>

      {/* HERO */}
      <section id="hero">
        <span className="eyebrow">A little something for you</span>
        <h1 className="hero-name">Happy Birthday, {HER_NAME}</h1>
        <p className="hero-sub">
          Every year you get to exist is a very good year for the rest of us.
        </p>
        <span className="scroll-hint">scroll down ↓</span>
      </section>

      {/* LETTER — click the envelope to open */}
      <section id="letter">
        {!envelopeOpen ? (
          <button
            type="button"
            className="envelope-wrap"
            onClick={openEnvelope}
            aria-label="Open the letter"
          >
            <div className="envelope">
              <div className="envelope-flap" />
              <div className="envelope-seal">♥</div>
            </div>
            <span className="envelope-hint">tap to open</span>
          </button>
        ) : (
          <div className="letter-frame">
            <span className="letter-label">A note, just for you</span>
            <div id="typewriter">
              {typed}
              <span className="caret" />
            </div>
            <div className={`signature-line ${showSignature ? "show" : ""}`}>
              — always yours
            </div>
          </div>
        )}
      </section>

      {/* PHOTO — click to reveal */}
      <section id="photo">
        <div className="photo-heading">one of my favorites</div>
        <button
          type="button"
          className="polaroid-btn"
          onClick={() => setPhotoRevealed(true)}
          aria-label="Reveal the photo"
        >
          <figure className={`polaroid ${photoRevealed ? "flipped" : ""}`}>
            <div className="photo-slot">
              {photoRevealed ? (
                PHOTO_SRC ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={PHOTO_SRC} alt="Us" />
                ) : (
                  <span>your photo goes here</span>
                )
              ) : (
                <span className="photo-cover">tap to reveal ✦</span>
              )}
            </div>
            <figcaption>us, always</figcaption>
          </figure>
        </button>
      </section>

      {/* CAKE + CANDLES */}
      <section id="candle-section">
        <div className="candle-heading">Make a wish</div>
        <div className="candle-instruction">(click the flames)</div>

        <div className="cake-wrap" onClick={blowOutCandles} role="button" tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") blowOutCandles();
          }}
        >
          <div className="candle-row">
            {[0, 1, 2].map((i) => (
              <div className="mini-candle" key={i}>
                <div className={`flame ${blownOut ? "out" : ""}`} />
                <div className="mini-wick" />
                <div className="mini-stick" />
              </div>
            ))}
          </div>

          <div className="cake">
            <div className="cake-frosting" />
            <div className="cake-tier tier-top">
              <span className="drip" style={{ left: "12%" }} />
              <span className="drip" style={{ left: "45%" }} />
              <span className="drip" style={{ left: "78%" }} />
            </div>
            <div className="cake-tier tier-bottom">
              <span className="sprinkle" style={{ left: "10%", top: "30%" }} />
              <span className="sprinkle" style={{ left: "30%", top: "60%" }} />
              <span className="sprinkle" style={{ left: "55%", top: "25%" }} />
              <span className="sprinkle" style={{ left: "72%", top: "55%" }} />
              <span className="sprinkle" style={{ left: "88%", top: "35%" }} />
            </div>
            <div className="cake-plate" />
          </div>

          {smokePuffs.map((i) => (
            <div
              key={i}
              className="smoke rise"
              style={{ animationDelay: `${i * 0.15}s`, left: `${38 + i * 8}%` }}
            />
          ))}

          {hearts.map((h) => (
            <span
              key={h.id}
              className="burst-heart go"
              style={
                {
                  left: "50%",
                  top: "10%",
                  animationDelay: `${h.delay}s`,
                  "--bx": `${h.bx}px`,
                  "--by": `${h.by}px`,
                } as React.CSSProperties
              }
            >
              ♥
            </span>
          ))}
        </div>

        <div className={`wish-reveal ${showWish ? "show" : ""}`}>
          {WISH_MESSAGE}
        </div>
      </section>

      {/* FINAL CAPTION */}
      <section id="final">
        <div className="final-caption">
          Here&apos;s to another year of being unreasonably lucky to love you
          <span className="heartbeat">♡</span>
        </div>
        <div className="final-name">Happy Birthday, {HER_NAME}</div>
      </section>

      <style jsx>{`
        .page {
          background: radial-gradient(
              ellipse 80% 50% at 50% -10%,
              rgba(107, 31, 58, 0.45),
              transparent
            ),
            radial-gradient(
              ellipse 60% 40% at 90% 80%,
              rgba(212, 175, 122, 0.08),
              transparent
            ),
            #150a17;
          color: #f6ece2;
          font-family: "Cormorant Garamond", serif;
          min-height: 100vh;
          overflow-x: hidden;
        }

        /* ---------- GATE ---------- */
        .gate {
          position: fixed;
          inset: 0;
          z-index: 50;
          background: radial-gradient(
              ellipse 80% 50% at 50% 20%,
              rgba(107, 31, 58, 0.55),
              transparent
            ),
            #150a17;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 6vh 6vw;
          transition: opacity 1.1s ease, visibility 1.1s ease;
          opacity: 1;
        }
        .gate-hidden {
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
        }
        .gate-flame {
          width: 12px;
          height: 30px;
          margin-bottom: 1.6rem;
          background: radial-gradient(
            circle at 50% 70%,
            #fff3c4 0%,
            #ffb84d 40%,
            #d4622a 75%,
            transparent 80%
          );
          border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
          animation: flicker 0.6s ease-in-out infinite alternate;
          filter: drop-shadow(0 0 14px rgba(255, 184, 77, 0.85));
        }
        .gate-eyebrow {
          letter-spacing: 0.35em;
          text-transform: uppercase;
          font-size: 0.7rem;
          color: #d4af7a;
        }
        .gate-name {
          font-family: "Playfair Display", serif;
          font-style: italic;
          font-weight: 600;
          font-size: clamp(2.4rem, 8vw, 4.2rem);
          margin: 0.3em 0 0.1em;
          background: linear-gradient(180deg, #fbe9d0 0%, #d4af7a 55%, #a97e4a 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .gate-sub {
          color: #c9a98f;
          font-size: 1rem;
          margin-bottom: 2.4rem;
        }
        .gate-countdown {
          display: flex;
          align-items: baseline;
          gap: 0.5rem;
        }
        .gate-unit {
          display: flex;
          flex-direction: column;
          align-items: center;
          min-width: 3.2rem;
        }
        .gate-num {
          font-family: "Playfair Display", serif;
          font-size: clamp(1.8rem, 5vw, 2.8rem);
          color: #fbe9d0;
          font-variant-numeric: tabular-nums;
        }
        .gate-label {
          font-size: 0.65rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #a97e4a;
          margin-top: 0.2rem;
        }
        .gate-colon {
          color: #a97e4a;
          font-size: 1.6rem;
          transform: translateY(-0.6rem);
        }
        .gate-celebrate {
          font-family: "Playfair Display", serif;
          font-style: italic;
          font-size: clamp(1.8rem, 5vw, 2.8rem);
          color: #fbe9d0;
          animation: riseIn 0.6s ease-out forwards;
        }

        .ambient {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 1;
          overflow: hidden;
        }
        .drift {
          position: absolute;
          top: -40px;
          opacity: 0;
          animation-name: driftDown;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          color: #e8a0a0;
          filter: drop-shadow(0 0 6px rgba(232, 160, 160, 0.35));
        }
        @keyframes driftDown {
          0% {
            transform: translateY(-5vh) translateX(0) rotate(0deg);
            opacity: 0;
          }
          8% {
            opacity: 0.7;
          }
          92% {
            opacity: 0.55;
          }
          100% {
            transform: translateY(105vh) translateX(var(--drift-x, 40px)) rotate(220deg);
            opacity: 0;
          }
        }

        section {
          position: relative;
          z-index: 2;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 8vh 6vw;
        }

        .eyebrow {
          letter-spacing: 0.35em;
          text-transform: uppercase;
          font-size: 0.7rem;
          color: #d4af7a;
          opacity: 0;
          animation: riseIn 1s ease-out 0.2s forwards;
        }

        .hero-name {
          font-family: "Playfair Display", serif;
          font-style: italic;
          font-weight: 600;
          font-size: clamp(3rem, 11vw, 7rem);
          line-height: 1.05;
          margin: 0.3em 0 0.15em;
          background: linear-gradient(180deg, #fbe9d0 0%, #d4af7a 55%, #a97e4a 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          opacity: 0;
          animation: riseIn 1.1s ease-out 0.45s forwards;
        }

        .hero-sub {
          font-size: clamp(1.1rem, 2.4vw, 1.5rem);
          color: #e9d4c8;
          max-width: 32rem;
          opacity: 0;
          animation: riseIn 1s ease-out 0.8s forwards;
        }

        @keyframes riseIn {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .scroll-hint {
          position: absolute;
          bottom: 6vh;
          font-size: 0.75rem;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: #a97e4a;
          opacity: 0;
          animation: riseIn 1s ease-out 1.3s forwards, bob 2.4s ease-in-out 2.3s infinite;
        }
        @keyframes bob {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(8px);
          }
        }

        /* ---------- ENVELOPE ---------- */
        .envelope-wrap {
          background: none;
          border: none;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          color: inherit;
          font: inherit;
        }
        .envelope {
          position: relative;
          width: min(70vw, 260px);
          height: 170px;
          background: linear-gradient(160deg, #f6ece2, #e0c9b8);
          border-radius: 4px;
          box-shadow: 0 30px 60px -20px rgba(0, 0, 0, 0.6);
          transition: transform 0.4s ease;
        }
        .envelope-wrap:hover .envelope {
          transform: translateY(-4px) scale(1.02);
        }
        .envelope-flap {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 0;
          border-left: 130px solid transparent;
          border-right: 130px solid transparent;
          border-top: 85px solid #d8bfa8;
        }
        .envelope-seal {
          position: absolute;
          top: 62px;
          left: 50%;
          transform: translateX(-50%);
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: radial-gradient(circle at 35% 35%, #b23a52, #6b1f3a);
          color: #f6ece2;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.9rem;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.4);
        }
        .envelope-hint {
          letter-spacing: 0.25em;
          text-transform: uppercase;
          font-size: 0.7rem;
          color: #a97e4a;
        }

        .letter-frame {
          max-width: 42rem;
          border: 1px solid rgba(212, 175, 122, 0.25);
          padding: clamp(2rem, 6vw, 4rem);
          position: relative;
          animation: riseIn 0.7s ease-out forwards;
        }
        .letter-frame::before,
        .letter-frame::after {
          content: "";
          position: absolute;
          width: 22px;
          height: 22px;
          border: 1px solid #d4af7a;
        }
        .letter-frame::before {
          top: -1px;
          left: -1px;
          border-right: none;
          border-bottom: none;
        }
        .letter-frame::after {
          bottom: -1px;
          right: -1px;
          border-left: none;
          border-top: none;
        }

        .letter-label {
          letter-spacing: 0.3em;
          text-transform: uppercase;
          font-size: 0.7rem;
          color: #d4af7a;
          margin-bottom: 1.4rem;
          display: block;
        }

        #typewriter {
          font-style: italic;
          font-size: clamp(1.3rem, 3vw, 1.9rem);
          line-height: 1.65;
          color: #f6ece2;
          min-height: 9em;
          text-align: left;
          white-space: pre-line;
        }
        .caret {
          display: inline-block;
          width: 1px;
          height: 1em;
          background: #d4af7a;
          margin-left: 2px;
          vertical-align: middle;
          animation: blink 0.9s steps(1) infinite;
        }
        @keyframes blink {
          50% {
            opacity: 0;
          }
        }

        .signature-line {
          margin-top: 2rem;
          font-family: "Parisienne", cursive;
          font-size: 2rem;
          color: #d4af7a;
          text-align: right;
          opacity: 0;
          transition: opacity 1.2s ease;
        }
        .signature-line.show {
          opacity: 1;
        }

        /* ---------- PHOTO ---------- */
        .polaroid-btn {
          background: none;
          border: none;
          padding: 0;
          cursor: pointer;
        }
        .polaroid {
          background: #f6ece2;
          padding: 1.1rem 1.1rem 3.2rem;
          width: min(78vw, 340px);
          box-shadow: 0 30px 60px -20px rgba(0, 0, 0, 0.6),
            0 0 0 1px rgba(212, 175, 122, 0.15);
          transform: rotate(-3deg);
          transition: transform 0.5s ease;
        }
        .polaroid:hover {
          transform: rotate(0deg) scale(1.02);
        }
        .polaroid.flipped {
          transform: rotate(0deg);
        }
        .photo-slot {
          width: 100%;
          aspect-ratio: 4 / 5;
          background: radial-gradient(
              circle at 30% 20%,
              rgba(232, 160, 160, 0.35),
              transparent 60%
            ),
            linear-gradient(160deg, #6b1f3a, #2a0f1f);
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(246, 236, 226, 0.55);
          font-style: italic;
          font-size: 1rem;
          text-align: center;
          padding: 1rem;
          overflow: hidden;
        }
        .photo-cover {
          letter-spacing: 0.1em;
        }
        .photo-slot :global(img) {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .polaroid figcaption {
          font-family: "Parisienne", cursive;
          color: #2a0f1f;
          font-size: 1.4rem;
          text-align: center;
          margin-top: 0.9rem;
        }

        .photo-heading {
          font-family: "Playfair Display", serif;
          font-style: italic;
          font-size: clamp(1.6rem, 4vw, 2.4rem);
          color: #fbe9d0;
          margin-bottom: 2.2rem;
        }

        .candle-heading {
          font-family: "Playfair Display", serif;
          font-style: italic;
          font-size: clamp(1.8rem, 4.5vw, 2.8rem);
          color: #fbe9d0;
          margin-bottom: 0.6rem;
        }
        .candle-instruction {
          color: #c9a98f;
          font-size: 1.05rem;
          margin-bottom: 3rem;
        }

        /* ---------- CAKE ---------- */
        .cake-wrap {
          position: relative;
          cursor: pointer;
          user-select: none;
          display: flex;
          flex-direction: column;
          align-items: center;
          background: none;
          border: none;
        }
        .candle-row {
          display: flex;
          gap: 22px;
          margin-bottom: -6px;
          z-index: 2;
        }
        .mini-candle {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .flame {
          width: 10px;
          height: 26px;
          background: radial-gradient(
            circle at 50% 70%,
            #fff3c4 0%,
            #ffb84d 40%,
            #d4622a 75%,
            transparent 80%
          );
          border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
          margin-bottom: -3px;
          transform-origin: bottom center;
          animation: flicker 0.6s ease-in-out infinite alternate;
          filter: drop-shadow(0 0 10px rgba(255, 184, 77, 0.8));
          transition: opacity 0.4s ease, transform 0.4s ease;
        }
        @keyframes flicker {
          0% {
            transform: scaleY(1) rotate(-2deg);
          }
          50% {
            transform: scaleY(1.08) rotate(2deg);
          }
          100% {
            transform: scaleY(0.96) rotate(-1deg);
          }
        }
        .flame.out {
          opacity: 0;
          transform: scaleY(0) translateY(10px);
        }
        .mini-wick {
          width: 2px;
          height: 7px;
          background: #3a2a1a;
          margin-bottom: -1px;
        }
        .mini-stick {
          width: 6px;
          height: 34px;
          background: repeating-linear-gradient(
            0deg,
            #e8a0a0,
            #e8a0a0 4px,
            #f6ece2 4px,
            #f6ece2 8px
          );
          border-radius: 2px;
        }

        .cake {
          position: relative;
          width: min(80vw, 260px);
          display: flex;
          flex-direction: column;
          align-items: center;
          z-index: 1;
        }
        .cake-frosting {
          width: 92%;
          height: 14px;
          background: #fbe9d0;
          border-radius: 8px 8px 0 0;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.15);
        }
        .cake-tier {
          position: relative;
          width: 100%;
          overflow: visible;
        }
        .tier-top {
          height: 60px;
          background: linear-gradient(180deg, #d4622a, #a94a20);
        }
        .tier-bottom {
          height: 90px;
          background: linear-gradient(180deg, #6b1f3a, #4a1428);
          border-radius: 0 0 6px 6px;
        }
        .drip {
          position: absolute;
          top: -2px;
          width: 16px;
          height: 26px;
          background: #fbe9d0;
          border-radius: 0 0 50% 50%;
        }
        .sprinkle {
          position: absolute;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #d4af7a;
        }
        .cake-plate {
          width: 110%;
          height: 10px;
          background: linear-gradient(180deg, #e0c9b8, #b89a82);
          border-radius: 50%;
          box-shadow: 0 8px 18px rgba(0, 0, 0, 0.4);
        }

        .smoke {
          position: absolute;
          top: 20px;
          width: 4px;
          height: 4px;
          background: rgba(220, 220, 220, 0.5);
          border-radius: 50%;
          opacity: 0;
        }
        .smoke.rise {
          animation: smokeRise 1.4s ease-out forwards;
        }
        @keyframes smokeRise {
          0% {
            opacity: 0.6;
            transform: translateY(0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translateY(-60px) scale(4);
          }
        }

        .wish-reveal {
          margin-top: 2.5rem;
          font-family: "Playfair Display", serif;
          font-style: italic;
          font-size: clamp(1.3rem, 3.2vw, 1.8rem);
          color: #fbe9d0;
          max-width: 30rem;
          opacity: 0;
          transform: translateY(10px);
          transition: opacity 1s ease, transform 1s ease;
        }
        .wish-reveal.show {
          opacity: 1;
          transform: translateY(0);
        }

        .burst-heart {
          position: absolute;
          font-size: 1.2rem;
          color: #e8a0a0;
          opacity: 0;
          pointer-events: none;
        }
        .burst-heart.go {
          animation: burstOut 1.1s ease-out forwards;
        }
        @keyframes burstOut {
          0% {
            opacity: 1;
            transform: translate(0, 0) scale(0.6);
          }
          100% {
            opacity: 0;
            transform: translate(var(--bx), var(--by)) scale(1.3);
          }
        }

        .final-caption {
          font-family: "Parisienne", cursive;
          font-size: clamp(1.8rem, 5vw, 2.6rem);
          color: #d4af7a;
          max-width: 34rem;
          line-height: 1.5;
        }
        .final-name {
          font-family: "Playfair Display", serif;
          font-style: italic;
          font-weight: 600;
          font-size: clamp(2.4rem, 7vw, 4rem);
          margin-top: 1rem;
          background: linear-gradient(180deg, #fbe9d0, #d4af7a);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .heartbeat {
          display: inline-block;
          animation: beat 1.4s ease-in-out infinite;
        }
        @keyframes beat {
          0%,
          100% {
            transform: scale(1);
          }
          15% {
            transform: scale(1.25);
          }
          30% {
            transform: scale(1);
          }
          45% {
            transform: scale(1.18);
          }
          60% {
            transform: scale(1);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.001ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.001ms !important;
          }
        }
      `}</style>
    </div>
  );
}