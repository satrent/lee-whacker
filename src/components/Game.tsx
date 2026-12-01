"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Eagle from "./Eagle";
import GoldenApple from "./GoldenApple";
import { sfx } from "./sounds";

type Kind = "lee" | "eagle" | "apple";
type Popper = { id: number; kind: Kind; hit: boolean; quote?: string };
type Floater = { id: number; hole: number; text: string; good: boolean };
type Phase = "menu" | "playing" | "over";

const HOLES = 9;
const ROUND_SECONDS = 45;
const START_LIVES = 3;

const LEE_QUOTES = [
  "Pop quiz!",
  "Indoor voices!",
  "Eyes on me!",
  "Line up!",
  "Homework time!",
  "Crisscross applesauce!",
  "Who took my stapler?",
  "Show your work!",
  "1, 2, 3, eyes on me!",
  "Is that gum?!",
];

const EAGLE_WAKES = [
  "SQUAWK! I was napping!",
  "Shhh! Eagle nap time!",
  "Who woke me up?!",
  "Five more minutes...",
];

const HIGH_FIVE_WORDS = ["High five!", "Nice!", "Awesome!", "Way to go!", "Up top!", "Woo-hoo!"];

const BEST_KEY = "whack-a-lee-best";
const bestListeners = new Set<() => void>();
const bestStore = {
  get: () => Number(localStorage.getItem(BEST_KEY) ?? 0),
  set: (n: number) => {
    localStorage.setItem(BEST_KEY, String(n));
    bestListeners.forEach((l) => l());
  },
  subscribe: (l: () => void) => {
    bestListeners.add(l);
    return () => bestListeners.delete(l);
  },
};

const pick = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];

export default function Game() {
  const [phase, setPhase] = useState<Phase>("menu");
  const [holes, setHoles] = useState<(Popper | null)[]>(Array(HOLES).fill(null));
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(START_LIVES);
  const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS);
  const [combo, setCombo] = useState(0);
  const [floaters, setFloaters] = useState<Floater[]>([]);
  const [shake, setShake] = useState(false);
  const [overReason, setOverReason] = useState<"time" | "eagle">("time");
  const [slap, setSlap] = useState(false);
  const [finalWasBest, setFinalWasBest] = useState(false);
  const [mouse, setMouse] = useState({ x: -200, y: -200 });

  const idRef = useRef(0);
  const holesRef = useRef(holes);
  useEffect(() => {
    holesRef.current = holes;
  }, [holes]);
  const best = useSyncExternalStore(bestStore.subscribe, bestStore.get, () => 0);
  const timers = useRef<number[]>([]);
  const startedAt = useRef(0);
  const scoreRef = useRef(0);

  const later = (fn: () => void, ms: number) => {
    const t = window.setTimeout(fn, ms);
    timers.current.push(t);
  };

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const endGame = useCallback((reason: "time" | "eagle") => {
    clearTimers();
    setOverReason(reason);
    setPhase("over");
    setHoles(Array(HOLES).fill(null));
    const final = scoreRef.current;
    setFinalWasBest(final > 0 && final > bestStore.get());
    if (final > bestStore.get()) bestStore.set(final);
    sfx.gameOver();
  }, []);

  // Spawner: gets faster as the round goes on
  useEffect(() => {
    if (phase !== "playing") return;
    let cancelled = false;

    const spawn = () => {
      if (cancelled) return;
      const elapsed = (performance.now() - startedAt.current) / 1000;
      const progress = Math.min(elapsed / ROUND_SECONDS, 1);
      const stay = 1300 - progress * 650; // how long it stays up
      const gap = 750 - progress * 400; // time between pops

      const free = holesRef.current
        .map((h, i) => (h ? -1 : i))
        .filter((i) => i >= 0);
      if (free.length) {
        const hole = pick(free);
        const r = Math.random();
        const kind: Kind = r < 0.07 ? "apple" : r < 0.07 + 0.15 + progress * 0.1 ? "eagle" : "lee";
        const id = ++idRef.current;
        setHoles((hs) => {
          const next = [...hs];
          next[hole] = {
            id,
            kind,
            hit: false,
            quote: kind === "lee" && Math.random() < 0.35 ? pick(LEE_QUOTES) : undefined,
          };
          return next;
        });
        sfx.pop();
        later(() => {
          setHoles((hs) => {
            const cur = hs[hole];
            if (!cur || cur.id !== id) return hs;
            if (!cur.hit && cur.kind === "lee") setCombo(0); // Lee left hanging!
            const next = [...hs];
            next[hole] = null;
            return next;
          });
        }, cur(stay, kind));
      }
      // Sometimes pop two at once later in the game
      if (progress > 0.4 && Math.random() < 0.25) later(spawn, 120);
      later(spawn, gap + Math.random() * 300);
    };

    later(spawn, 500);
    return () => {
      cancelled = true;
    };
  }, [phase]);

  // Countdown
  useEffect(() => {
    if (phase !== "playing") return;
    const iv = window.setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          window.clearInterval(iv);
          endGame("time");
          return 0;
        }
        if (t <= 6) sfx.tick();
        return t - 1;
      });
    }, 1000);
    return () => window.clearInterval(iv);
  }, [phase, endGame]);

  useEffect(() => () => clearTimers(), []);

  const start = () => {
    clearTimers();
    setHoles(Array(HOLES).fill(null));
    setScore(0);
    scoreRef.current = 0;
    setLives(START_LIVES);
    setTimeLeft(ROUND_SECONDS);
    setCombo(0);
    setFloaters([]);
    startedAt.current = performance.now();
    setPhase("playing");
    sfx.start();
  };

  const addFloater = (hole: number, text: string, good: boolean) => {
    const id = ++idRef.current;
    setFloaters((f) => [...f, { id, hole, text, good }]);
    later(() => setFloaters((f) => f.filter((x) => x.id !== id)), 900);
  };

  const addScore = (n: number) => {
    scoreRef.current = Math.max(0, scoreRef.current + n);
    setScore(scoreRef.current);
  };

  const hitHole = (i: number) => {
    if (phase !== "playing") return;
    const p = holes[i];
    if (!p || p.hit) return;

    setHoles((hs) => {
      const next = [...hs];
      if (next[i]) next[i] = { ...next[i]!, hit: true };
      return next;
    });
    later(() => {
      setHoles((hs) => {
        if (hs[i]?.id !== p.id) return hs;
        const next = [...hs];
        next[i] = null;
        return next;
      });
    }, 450);

    if (p.kind === "lee") {
      const newCombo = combo + 1;
      setCombo(newCombo);
      const bonus = newCombo >= 10 ? 3 : newCombo >= 5 ? 2 : 1;
      addScore(bonus);
      addFloater(i, bonus > 1 ? `${pick(HIGH_FIVE_WORDS)} x${bonus}` : pick(HIGH_FIVE_WORDS), true);
      sfx.highFive();
    } else if (p.kind === "apple") {
      addScore(5);
      addFloater(i, "+5 Apple for the teacher!", true);
      sfx.apple();
    } else {
      setCombo(0);
      addScore(-3);
      addFloater(i, pick(EAGLE_WAKES), false);
      setShake(true);
      later(() => setShake(false), 400);
      sfx.oops();
      const left = lives - 1;
      setLives(left);
      if (left <= 0) later(() => endGame("eagle"), 500);
    }
  };

  const onPointerDown = () => {
    setSlap(true);
    later(() => setSlap(false), 120);
  };

  return (
    <main
      className={`stage ${shake ? "shake" : ""} ${phase === "playing" ? "playing" : ""}`}
      onPointerMove={(e) => setMouse({ x: e.clientX, y: e.clientY })}
      onPointerDown={onPointerDown}
    >
      <header className="hud">
        <h1 className="title">
          High-Five{" "}
          <span className="nowrap">
            <span>Mr. Lee</span>!
          </span>
        </h1>
        <div className="stats">
          <div className="stat">
            <small>Score</small>
            <b>{score}</b>
          </div>
          <div className="stat">
            <small>Time</small>
            <b className={timeLeft <= 5 && phase === "playing" ? "urgent" : ""}>{timeLeft}</b>
          </div>
          <div className="stat">
            <small>Eagle naps</small>
            <b className="hearts">
              {Array.from({ length: START_LIVES }, (_, i) => (
                <span key={i} className={i < lives ? "" : "lost"}>
                  💤
                </span>
              ))}
            </b>
          </div>
          <div className="stat">
            <small>Best</small>
            <b>{best}</b>
          </div>
        </div>
        <div className={`combo ${combo >= 3 ? "show" : ""}`}>🔥 {combo} in a row!</div>
      </header>

      <section className="board">
        {holes.map((p, i) => (
          <div className="hole" key={i}>
            <div className="hole-back" />
            <div className="mask">
            <button
              className={`popper ${p ? "up" : ""} ${p?.hit ? "hit" : ""} ${p ? p.kind : ""}`}
              onPointerDown={() => hitHole(i)}
              aria-label={p ? p.kind : "empty hole"}
              tabIndex={-1}
            >
              {p?.kind === "lee" && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src="/lee-five.jpg" alt="Mr. Lee, hand up for a high five" draggable={false} />
              )}
              {p?.kind === "eagle" && <Eagle awake={p.hit} />}
              {p?.kind === "apple" && <GoldenApple />}
              {p?.hit && p.kind === "lee" && (
                <>
                  <span className="sparkles">✨</span>
                  <span className="five">✋</span>
                </>
              )}
            </button>
            </div>
            <div className="hole-front" />
            {p?.quote && !p.hit && <div className="bubble">{p.quote}</div>}
            {floaters
              .filter((f) => f.hole === i)
              .map((f) => (
                <div key={f.id} className={`floater ${f.good ? "good" : "bad"}`}>
                  {f.text}
                </div>
              ))}
          </div>
        ))}
      </section>

      {phase !== "playing" && (
        <div className="overlay">
          <div className="card">
            {phase === "menu" ? (
              <>
                <h2>High-Five Mr. Lee!</h2>
                <div className="rules">
                  <div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/lee-head.jpg" alt="" className="mini" />
                    <p>
                      <b>High-five Mr. Lee</b>
                      <br />
                      +1 point (combos get more!)
                    </p>
                  </div>
                  <div>
                    <span className="mini-eagle">
                      <Eagle />
                    </span>
                    <p>
                      <b>Shh! Don&apos;t wake the napping eagle!</b>
                      <br />
                      −3 points. Wake it 3 times and it&apos;s game over
                    </p>
                  </div>
                  <div>
                    <span className="mini-apple">
                      <GoldenApple />
                    </span>
                    <p>
                      <b>Golden apple</b>
                      <br />
                      +5 points!
                    </p>
                  </div>
                </div>
                <button className="big" onClick={start}>
                  Start! ✋
                </button>
              </>
            ) : (
              <>
                <h2>{overReason === "eagle" ? "You woke up the eagle! 🦅" : "Time's up! ⏰"}</h2>
                <p className="final">
                  You gave Mr. Lee <b>{score}</b> points of high fives!
                </p>
                {finalWasBest && <p className="newbest">🏆 New high score! 🏆</p>}
                <p className="grade">Report card: {grade(score)}</p>
                <button className="big" onClick={start}>
                  Play again!
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {phase === "playing" && (
        <div
          className={`hand ${slap ? "slap" : ""}`}
          style={{ left: mouse.x, top: mouse.y }}
          aria-hidden
        >
          ✋
        </div>
      )}
    </main>
  );
}

// Golden apples and eagles hang around a little differently than Lee
function cur(stay: number, kind: Kind) {
  if (kind === "apple") return stay * 0.7;
  if (kind === "eagle") return stay * 1.2;
  return stay;
}

function grade(score: number) {
  if (score >= 60) return "A+ ⭐ Teacher's pet!";
  if (score >= 45) return "A — Gold star!";
  if (score >= 30) return "B — Great job!";
  if (score >= 18) return "C — Not bad!";
  if (score >= 8) return "D — Needs practice";
  return "F — See me after class 😅";
}
