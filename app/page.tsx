"use client";

import { useEffect, useRef, useState } from "react";

/* ============================================
   EDIT THESE TO PERSONALIZE
   ============================================ */
const HER_NAME = "Rakxya";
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

export default function BirthdayPage() {
  const [drifts, setDrifts] = useState<Drift[]>([]);
  const [typed, setTyped] = useState("");
  const [typingStarted, setTypingStarted] = useState(false);
  const [showSignature, setShowSignature] = useState(false);
  const [blownOut, setBlownOut] = useState(false);
  const [showWish, setShowWish] = useState(false);
  const [hearts, setHearts] = useState<BurstHeart[]>([]);
  const [smokePuffs, setSmokePuffs] = useState<number[]>([]);

  const letterRef = useRef<HTMLDivElement>(null);
  const heartIdRef = useRef(0);

  // ambient floating hearts / petals
  useEffect(() => {
    const glyphs = ["♥", "❀", "✿"];
    const count = typeof window !== "undefined" && window.innerWidth < 640 ? 10 : 18;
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

  // typewriter, triggered when the letter scrolls into view
  useEffect(() => {
    if (!letterRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setTypingStarted(true);
        });
      },
      { threshold: 0.4 }
    );
    observer.observe(letterRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!typingStarted) return;
    let i = 0;
    let cancelled = false;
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
    return () => {
      cancelled = true;
    };
  }, [typingStarted]);

  function blowOutCandle() {
    if (blownOut) return;
    setBlownOut(true);

    setSmokePuffs([0, 1, 2, 3]);

    const newHearts: BurstHeart[] = Array.from({ length: 14 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const dist = 60 + Math.random() * 90;
      heartIdRef.current += 1;
      return {
        id: heartIdRef.current,
        bx: Math.cos(angle) * dist,
        by: Math.sin(angle) * dist - 40,
        delay: Math.random() * 0.15,
      };
    });
    setHearts(newHearts);
    setTimeout(() => setHearts([]), 1400);
    setTimeout(() => setShowWish(true), 500);
  }

  return (
    <div className="page">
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

      {/* LETTER */}
      <section id="letter">
        <div className="letter-frame" ref={letterRef}>
          <span className="letter-label">A note, just for you</span>
          <div id="typewriter">
            {typed}
            <span className="caret" />
          </div>
          <div className={`signature-line ${showSignature ? "show" : ""}`}>
            — always yours
          </div>
        </div>
      </section>

      {/* PHOTO */}
      <section id="photo">
        <div className="photo-heading">one of my favorites</div>
        <figure className="polaroid">
          <div className="photo-slot">
            {PHOTO_SRC ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={PHOTO_SRC} alt="Us" />
            ) : (
              <span>your photo goes here</span>
            )}
          </div>
          <figcaption>us, always</figcaption>
        </figure>
      </section>

      {/* CANDLE */}
      <section id="candle-section">
        <div className="candle-heading">Make a wish</div>
        <div className="candle-instruction">(click the flame)</div>
        <div className="candle-wrap" onClick={blowOutCandle}>
          <div className={`flame ${blownOut ? "out" : ""}`} />
          <div className="wick" />
          <div className="wax" />

          {smokePuffs.map((i) => (
            <div
              key={i}
              className="smoke rise"
              style={{ animationDelay: `${i * 0.15}s` }}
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
            transform: translateY(105vh) translateX(var(--drift-x, 40px))
              rotate(220deg);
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
          background: linear-gradient(
            180deg,
            #fbe9d0 0%,
            #d4af7a 55%,
            #a97e4a 100%
          );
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
          animation: riseIn 1s ease-out 1.3s forwards,
            bob 2.4s ease-in-out 2.3s infinite;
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

        .letter-frame {
          max-width: 42rem;
          border: 1px solid rgba(212, 175, 122, 0.25);
          padding: clamp(2rem, 6vw, 4rem);
          position: relative;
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

        .candle-wrap {
          position: relative;
          cursor: pointer;
          user-select: none;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .flame {
          width: 14px;
          height: 34px;
          background: radial-gradient(
            circle at 50% 70%,
            #fff3c4 0%,
            #ffb84d 40%,
            #d4622a 75%,
            transparent 80%
          );
          border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
          margin-bottom: -4px;
          transform-origin: bottom center;
          animation: flicker 0.6s ease-in-out infinite alternate;
          filter: drop-shadow(0 0 12px rgba(255, 184, 77, 0.8));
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
        .wick {
          width: 3px;
          height: 10px;
          background: #3a2a1a;
          margin-bottom: -1px;
        }
        .wax {
          width: 40px;
          height: 90px;
          background: linear-gradient(180deg, #f6ece2, #e0c9b8);
          border-radius: 4px 4px 2px 2px;
          box-shadow: inset -6px 0 10px rgba(0, 0, 0, 0.12);
        }
        .smoke {
          position: absolute;
          top: -10px;
          width: 4px;
          height: 4px;
          background: rgba(220, 220, 220, 0.5);
          border-radius: 50%;
          opacity: 0;
          left: calc(50% - 2px);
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