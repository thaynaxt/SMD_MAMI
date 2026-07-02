import { useEffect, useRef, useState } from "react";
import Design from "../imports/4-1";
import IntroSplash from "../imports/1";
import Instructions from "../imports/9";
import ModalTenteNovamente from "../imports/ModalTenteNovamente";
import InfoIcon from "../imports/Error";
import VictoryScreen from "../imports/6";

type PlanetKey =
  | "Mercúrio"
  | "Vênus"
  | "Terra"
  | "Marte"
  | "Júpiter"
  | "Saturno"
  | "Urano"
  | "Netuno";

type Planet = {
  name: PlanetKey;
  answer: number;
  // inset percentages from the original design (top, right, bottom, left)
  inset: [number, number, number, number];
};

const PLANETS: Planet[] = [
  { name: "Mercúrio", answer: 0.39, inset: [47.36, 71.79, 47.33, 24.22] },
  { name: "Vênus", answer: 0.72, inset: [25.11, 64.72, 67.27, 29.57] },
  { name: "Terra", answer: 1.0, inset: [59.71, 51.7, 28.01, 39.09] },
  { name: "Marte", answer: 1.52, inset: [34.08, 43.24, 58.74, 51.38] },
  { name: "Júpiter", answer: 5.2, inset: [45.29, 28.94, 37.79, 58.36] },
  { name: "Saturno", answer: 9.54, inset: [8.74, 22.55, 76.04, 63.02] },
  { name: "Urano", answer: 19.19, inset: [30.11, 9.82, 55.93, 77.46] },
  { name: "Netuno", answer: 30.06, inset: [56.78, 1.22, 27.84, 87.24] },
];

const TOLERANCE = 0.02;
const DESIGN_W = 2320;
const DESIGN_H = 1750;

function parseNum(s: string): number | null {
  const cleaned = s.replace(",", ".").trim();
  if (cleaned === "") return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

function isCorrect(input: string, answer: number): boolean {
  const n = parseNum(input);
  if (n === null) return false;
  return Math.abs(n - answer) <= TOLERANCE;
}

// Native modal dimensions of the imported ModalTenteNovamente design.
const MODAL_W = 1000;
const MODAL_H = 640;

function Alien({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const update = () => {
      if (!ref.current) return;
      const availW = ref.current.clientWidth * 0.9;
      const availH = ref.current.clientHeight * 0.9;
      setScale(Math.min(availW / MODAL_W, availH / MODAL_H, 1));
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return (
    <div
      ref={ref}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative"
        style={{
          width: MODAL_W,
          height: MODAL_H,
          transform: `scale(${scale})`,
          transformOrigin: "center",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <ModalTenteNovamente />
        {/* Close button overlay on the design's X circle */}
        <button
          onClick={onClose}
          aria-label="Fechar"
          className="absolute rounded-full hover:scale-110 active:scale-95 transition-transform cursor-pointer"
          style={{
            top: 43,
            left: 820,
            width: 132,
            height: 132,
          }}
        />
      </div>
    </div>
  );
}

// A dark radial mask that covers a planet until it's revealed. Sits on top of
// the imported design at the planet's inset coordinates and blends into space.
function PlanetMask({ planet }: { planet: Planet }) {
  const [t, r, b, l] = planet.inset;
  // pad the mask outward so it fully covers the planet + halo
  const pad = 3;
  return (
    <div
      className="absolute pointer-events-none"
      style={{
        top: `${t - pad}%`,
        right: `${r - pad}%`,
        bottom: `${b - pad}%`,
        left: `${l - pad}%`,
        background:
          "radial-gradient(circle, #0b0a2a 0%, #0b0a2a 55%, rgba(11,10,42,0.85) 75%, rgba(11,10,42,0) 100%)",
      }}
    />
  );
}

const emptyStr = (): Record<PlanetKey, string> => ({
  Mercúrio: "",
  Vênus: "",
  Terra: "",
  Marte: "",
  Júpiter: "",
  Saturno: "",
  Urano: "",
  Netuno: "",
});

const emptyBool = (): Record<PlanetKey, boolean> => ({
  Mercúrio: false,
  Vênus: false,
  Terra: false,
  Marte: false,
  Júpiter: false,
  Saturno: false,
  Urano: false,
  Netuno: false,
});

type Screen = "intro" | "instructions" | "game";

function IntroScreen({
  children,
  onAdvance,
  designH,
}: {
  children: React.ReactNode;
  onAdvance: () => void;
  designH: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const update = () => {
      if (!ref.current) return;
      setScale(
        Math.min(ref.current.clientWidth / DESIGN_W, ref.current.clientHeight / designH),
      );
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [designH]);
  return (
    <button
      ref={ref}
      onClick={onAdvance}
      className="size-full bg-gradient-to-r from-[#24205b] to-[#030207] overflow-hidden relative cursor-pointer text-left"
    >
      <div
        className="absolute left-1/2 top-1/2 origin-center pointer-events-none"
        style={{
          width: DESIGN_W,
          height: designH,
          transform: `translate(-50%, -50%) scale(${scale})`,
        }}
      >
        {children}
      </div>
    </button>
  );
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("intro");
  const [inputs, setInputs] = useState<Record<PlanetKey, string>>(emptyStr());
  const [revealed, setRevealed] = useState<Record<PlanetKey, boolean>>(emptyBool());
  const [alien, setAlien] = useState(false);
  const [done, setDone] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const update = () => {
      if (!wrapRef.current) return;
      const w = wrapRef.current.clientWidth;
      const h = wrapRef.current.clientHeight;
      setScale(Math.min(w / DESIGN_W, h / DESIGN_H));
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const handleSubmit = (name: PlanetKey) => {
    const planet = PLANETS.find((p) => p.name === name)!;
    if (parseNum(inputs[name]) === null) return;
    if (isCorrect(inputs[name], planet.answer)) {
      setRevealed((prev) => {
        const next = { ...prev, [name]: true };
        if (PLANETS.every((p) => next[p.name])) setDone(true);
        return next;
      });
    } else {
      setAlien(true);
    }
  };

  const handleReset = () => {
    setInputs(emptyStr());
    setRevealed(emptyBool());
    setDone(false);
    setScreen("intro");
  };

  if (screen === "intro") {
    return (
      <IntroScreen designH={1500} onAdvance={() => setScreen("instructions")}>
        <IntroSplash />
      </IntroScreen>
    );
  }

  if (screen === "instructions") {
    return (
      <IntroScreen designH={1500} onAdvance={() => setScreen("game")}>
        <Instructions />
      </IntroScreen>
    );
  }

  if (done) {
    return (
      <IntroScreen designH={1700} onAdvance={handleReset}>
        <VictoryScreen />
      </IntroScreen>
    );
  }

  return (
    <div
      ref={wrapRef}
      className="size-full bg-gradient-to-r from-[#24205b] to-[#030207] overflow-hidden relative"
    >
      <div
        className="absolute left-1/2 top-1/2 origin-center"
        style={{
          width: DESIGN_W,
          height: DESIGN_H,
          transform: `translate(-50%, -50%) scale(${scale})`,
        }}
      >
        {/* Imported design: sun, orbits, planets with faces */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ width: DESIGN_W, height: DESIGN_H }}
        >
          <Design />
        </div>

        {/* Mask each unrevealed planet — sits on top of the design */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ width: DESIGN_W, height: DESIGN_H }}
        >
          {PLANETS.map((p) =>
            revealed[p.name] ? null : <PlanetMask key={p.name} planet={p} />,
          )}
        </div>

        {/* Cover the design's built-in hint box (Frame20) with the space background */}
        <div
          className="absolute pointer-events-none z-10"
          style={{
            left: 170,
            top: 1145,
            width: 780,
            height: 240,
            background:
              "linear-gradient(90deg, #24205b 0%, #221e58 50%, #1c1a4d 100%)",
          }}
        />

        {/* Interactive input bar — covers the original answer bar area */}
        <div
          className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center p-[80px] z-20"
          style={{ top: 1264, width: DESIGN_W }}
        >
          <div className="bg-[#d4eef9] rounded-[24.783px] w-full border-2 border-[#26a9e0]">
            <div className="flex flex-col gap-[48.409px] items-start justify-center p-[41.305px]">
              <div className="flex items-center gap-[24px] relative">
                <p className="font-['Inter:Extra_Bold',sans-serif] font-extrabold text-[#00063e] text-[48.409px]">
                  Distância ao Sol
                </p>
                <button
                  type="button"
                  onClick={() => setShowHint((v) => !v)}
                  aria-label="Ajuda"
                  className="w-[56px] h-[56px] hover:scale-110 active:scale-95 transition-transform cursor-pointer"
                >
                  <InfoIcon />
                </button>
                {showHint && (
                  <div
                    className="absolute left-full ml-6 top-1/2 -translate-y-1/2 bg-[#d4eef9] border-2 border-[#26a9e0] rounded-[30px] p-[40px] shadow-2xl z-30"
                    style={{ width: 700 }}
                  >
                    <button
                      onClick={() => setShowHint(false)}
                      aria-label="Fechar"
                      className="absolute top-3 right-4 text-[#00063e] text-[32px] font-['Inter:Bold',sans-serif] font-bold hover:scale-110 active:scale-95 cursor-pointer leading-none"
                    >
                      ×
                    </button>
                    <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[#00063e] text-[30px]">
                      Coloque a distância do planeta para encontrá-lo no Sistema
                      Solar
                    </p>
                  </div>
                )}
              </div>
              <div className="flex gap-[48.202px] items-start">
                {PLANETS.map((p) => {
                  const isRevealed = revealed[p.name];
                  return (
                    <div
                      key={p.name}
                      className="flex flex-col gap-[9.682px] items-start w-[216.365px]"
                    >
                      <p
                        className="font-['Inter:Bold',sans-serif] font-bold text-[33.886px] w-full"
                        style={{ color: "#00063e" }}
                      >
                        {p.name}
                      </p>
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          handleSubmit(p.name);
                        }}
                        className="bg-white rounded-[17.853px] w-full flex items-center"
                        style={{
                          border: `8px solid ${
                            isRevealed ? "#7cef6e" : "rgba(107,107,107,0.5)"
                          }`,
                        }}
                      >
                        <input
                          type="text"
                          inputMode="decimal"
                          disabled={isRevealed}
                          value={inputs[p.name]}
                          onChange={(e) =>
                            setInputs((prev) => ({
                              ...prev,
                              [p.name]: e.target.value,
                            }))
                          }
                          placeholder="? UA"
                          className="w-full px-4 py-[14px] outline-none bg-transparent font-['Inter:Bold',sans-serif] font-bold text-[#00063e] text-[36px] placeholder:text-[rgba(107,107,107,0.5)] disabled:opacity-100"
                        />
                        {!isRevealed ? (
                          <button
                            type="submit"
                            className="bg-[#7447a4] hover:bg-[#5f3990] active:scale-95 transition-all rounded-[12px] px-4 py-2 mr-2 text-white font-['Inter:Bold',sans-serif] font-bold text-[24px] shrink-0 cursor-pointer"
                          >
                            OK
                          </button>
                        ) : (
                          <span className="text-[#7cef6e] shrink-0 pr-4 text-[40px] leading-none">
                            ✓
                          </span>
                        )}
                      </form>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Success button (like the "Finalizar" in the original design) */}
      </div>

      {alien && <Alien onClose={() => setAlien(false)} />}
    </div>
  );
}
