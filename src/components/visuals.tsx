import type { CSSProperties, ReactNode } from "react";

const surface =
  "bg-white shadow-[0_0_0_0.5px_rgba(0,0,0,0.08),0_8px_24px_rgba(0,0,0,0.06)]";

export type Tone = "lagoon" | "sunset" | "reef" | "dusk" | "sand" | "storm";

const blob = (size: string, at: string, color: string) =>
  `radial-gradient(${size} at ${at}, ${color}, transparent 70%)`;

export const tones: Record<Tone, { base: string; layers: string[] }> = {
  lagoon: {
    base: "#2f7fb5",
    layers: [
      blob("60% 65%", "12% 18%", "#9be3ee"),
      blob("55% 60%", "88% 22%", "#2d4fb3"),
      blob("50% 55%", "28% 88%", "#45c2b0"),
      blob("70% 70%", "78% 105%", "#123f73"),
    ],
  },
  sunset: {
    base: "#e2683f",
    layers: [
      blob("60% 60%", "18% 14%", "#ffc078"),
      blob("55% 60%", "82% 20%", "#ff8a65"),
      blob("60% 65%", "92% 92%", "#b83463"),
      blob("55% 60%", "8% 100%", "#7c2d5f"),
    ],
  },
  reef: {
    base: "#2f9c86",
    layers: [
      blob("55% 60%", "14% 16%", "#e3f5a6"),
      blob("55% 60%", "86% 18%", "#7fdcc4"),
      blob("65% 65%", "90% 95%", "#1a6c86"),
      blob("50% 55%", "10% 95%", "#3c8f5c"),
    ],
  },
  dusk: {
    base: "#6c60b3",
    layers: [
      blob("55% 60%", "86% 14%", "#f5abbd"),
      blob("55% 60%", "16% 18%", "#bba6ea"),
      blob("60% 65%", "8% 96%", "#31378c"),
      blob("55% 60%", "86% 100%", "#f7c49b"),
    ],
  },
  sand: {
    base: "#e6a873",
    layers: [
      blob("60% 60%", "18% 16%", "#fff1d6"),
      blob("50% 55%", "84% 16%", "#f7c96b"),
      blob("60% 65%", "88% 96%", "#d9705c"),
      blob("50% 55%", "10% 100%", "#c98a5a"),
    ],
  },
  storm: {
    base: "#6f7d93",
    layers: [
      blob("60% 60%", "22% 18%", "#d3dbe6"),
      blob("50% 55%", "84% 22%", "#a2aec0"),
      blob("65% 65%", "86% 98%", "#283247"),
      blob("50% 55%", "8% 96%", "#4c5a74"),
    ],
  },
};

export function toneStyle(tone: Tone): CSSProperties {
  const { base, layers } = tones[tone];
  return { backgroundColor: base, backgroundImage: layers.join(", ") };
}

export function Backdrop({
  tone,
  className = "",
  style,
}: {
  tone: Tone;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 overflow-hidden ${className}`}
      style={style}
    >
      <div className="absolute inset-0" style={toneStyle(tone)} />
      <div className="grain absolute inset-0" />
    </div>
  );
}

export function Stage({
  tone,
  children,
  className = "",
}: {
  tone?: Tone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className="relative isolate size-full">
      {tone && <Backdrop tone={tone} />}
      <div
        className={`relative flex size-full items-center justify-center p-8 ${className}`}
      >
        {children}
      </div>
    </div>
  );
}

export function Suggestion() {
  return (
    <div dir="rtl" lang="dv" className="w-full max-w-[17rem] font-thaana">
      <p className={`rounded-xl px-5 py-4 text-[22px] ${surface}`}>
        ސިޓީ <span className="spelling-error">ފޮނުވާށެވ</span>
      </p>
      <div className={`ms-8 mt-2 rounded-xl p-1.5 text-[18px] ${surface}`}>
        <p className="rounded-lg bg-[#f5f3f1] px-3 py-1.5">ފޮނުވާށެވެ</p>
        <p className="px-3 py-1.5 text-[#777169]">ފޮނުވާށޭ</p>
        <p className="px-3 py-1.5 text-[#777169]">ފޮނުވާލެވޭ</p>
      </div>
    </div>
  );
}

export function GrammarFix() {
  return (
    <div className="w-full max-w-[20rem]">
      <p
        dir="rtl"
        lang="dv"
        className={`rounded-xl px-5 py-4 font-thaana text-[20px] leading-[2] ${surface}`}
      >
        <span className="underline decoration-[#3b82f6] decoration-2 underline-offset-[0.5em]">
          މައްސަލަތަށް
        </span>{" "}
        މަޝްވަރާކުރެވުނެވެ
      </p>
      <div className={`mt-2 ms-6 rounded-xl px-4 py-3 ${surface}`}>
        <p className="text-[13px] text-[#777169]">Grammar</p>
        <p dir="rtl" lang="dv" className="mt-1 font-thaana text-[18px]">
          <span className="text-[#a8a29e] line-through">މައްސަލަތަށް</span>{" "}
          <span className="rounded-md bg-[#eef4ff] px-1.5 text-[#1d4ed8]">
            މައްސަލަތައް
          </span>
        </p>
      </div>
    </div>
  );
}

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[14px] whitespace-nowrap ${surface}`}
    >
      {children}
    </span>
  );
}

export function Paper() {
  return (
    <div
      dir="rtl"
      lang="dv"
      className={`w-full max-w-[18rem] translate-y-8 rounded-t-xl px-7 pt-7 pb-14 font-thaana ${surface}`}
    >
      <p className="text-center text-[18px]">ސިޓީ</p>
      <p className="mt-4 text-[15px] leading-[2] text-[#57534e]">
        މި ސިޓީ ފޮނުވަނީ <span dir="ltr">HR</span> ސެކްޝަނަށް.
      </p>
      <div className="mt-3 space-y-2.5">
        <div className="h-2 w-full rounded-full bg-[#ebe8e4]" />
        <div className="h-2 w-4/5 rounded-full bg-[#ebe8e4]" />
        <div className="h-2 w-3/5 rounded-full bg-[#ebe8e4]" />
      </div>
    </div>
  );
}

function Segment({ items, active }: { items: string[]; active: number }) {
  return (
    <div className="flex rounded-[10px] bg-[#f5f3f1] p-1 text-[13px]">
      {items.map((item, i) => (
        <span
          key={item}
          className={`flex-1 rounded-[7px] px-3 py-1.5 text-center whitespace-nowrap ${
            i === active
              ? "bg-white shadow-[0_0_0_0.5px_rgba(0,0,0,0.1),0_1px_2px_rgba(0,0,0,0.06)]"
              : "text-[#777169]"
          }`}
        >
          {item}
        </span>
      ))}
    </div>
  );
}

export function TonePanel() {
  return (
    <div className={`w-full max-w-[19rem] rounded-2xl p-4 ${surface}`}>
      <p className="text-[13px] text-[#777169]">This sounds</p>
      <p className="mt-1 text-[17px]">Formal and confident</p>
      <div className="mt-4">
        <Segment items={["Formal", "Friendly", "Direct"]} active={0} />
      </div>
      <div className="mt-3 flex items-center justify-between rounded-[10px] bg-[#f5f3f1] px-3 py-2 text-[13px]">
        <span>Make it clearer</span>
        <span className="text-[#777169]">2 sentences</span>
      </div>
    </div>
  );
}

export function RewritePanel() {
  return (
    <div className={`w-full max-w-[19rem] rounded-2xl p-4 ${surface}`}>
      <p className="text-[13px] text-[#777169]">Rewrite this paragraph</p>
      <div className="mt-3">
        <Segment items={["Formal", "Simple", "Friendly"]} active={1} />
      </div>
      <div className="mt-3 flex items-center justify-between rounded-[10px] bg-[#f5f3f1] px-3 py-2 text-[13px]">
        <span>Translate</span>
        <span dir="ltr" className="text-[#777169]">
          <bdi lang="dv" className="font-thaana">
            ދިވެހި
          </bdi>{" "}
          → English
        </span>
      </div>
    </div>
  );
}

export const cardIcons = {
  languages:
    "M4 5h8M8 3v2M10.5 5c-.8 3.5-3 6.5-6.5 8M6 9c1 2 2.8 3.6 5 4.5M13 21l4-10 4 10M14.5 17.5h5",
  dictionary:
    "M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5zM5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3M12 7.5v6M9 10.5h6",
  offline:
    "M2 8.5a15 15 0 0 1 6-3.2M12.5 5a15 15 0 0 1 9.5 3.5M5 12a10 10 0 0 1 4.5-2.4M16.5 10.7A10 10 0 0 1 19 12M8.5 15.5a5 5 0 0 1 7 0M12 19h.01M3 3l18 18",
  apps: "M5.5 4h3.5A1.5 1.5 0 0 1 10.5 5.5V9A1.5 1.5 0 0 1 9 10.5H5.5A1.5 1.5 0 0 1 4 9V5.5A1.5 1.5 0 0 1 5.5 4zM15 4h3.5A1.5 1.5 0 0 1 20 5.5V9a1.5 1.5 0 0 1-1.5 1.5H15A1.5 1.5 0 0 1 13.5 9V5.5A1.5 1.5 0 0 1 15 4zM5.5 13.5H9a1.5 1.5 0 0 1 1.5 1.5v3.5A1.5 1.5 0 0 1 9 20H5.5A1.5 1.5 0 0 1 4 18.5V15a1.5 1.5 0 0 1 1.5-1.5zM16.75 13.5v6.5M13.5 16.75H20",
  plagiarism: "M8 3h7l4 4v11H8zM15 3v4h4M5 7v14h10M11 11h5M11 14h5",
  detector:
    "M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM20 20l-4.8-4.8M10.5 7.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z",
  citation: "M5 18c2.5 0 4-1.5 4-4V7H4v6h5M15 18c2.5 0 4-1.5 4-4V7h-5v6h5",
  shared:
    "M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5zM5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3M9 10.5l2 2 4-4",
  style: "M3 16.5 16.5 3 21 7.5 7.5 21zM7 12.5l2 2M10 9.5l2 2M13 6.5l2 2",
  people:
    "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14a6.5 6.5 0 0 1 3.5 6",
  reports: "M4 20h16M7 16v-5M12 16V6M17 16v-8",
};

export function CardIcon({
  icon,
  soon,
}: {
  icon: keyof typeof cardIcons;
  soon?: boolean;
}) {
  return (
    <div className="flex flex-col items-center gap-3">
      <span className="flex size-16 items-center justify-center rounded-2xl bg-white shadow-sm">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-8">
          <path
            d={cardIcons[icon]}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {soon && (
        <span className="rounded-full bg-black/70 px-2.5 py-0.5 text-[12px] text-white backdrop-blur">
          Coming soon
        </span>
      )}
    </div>
  );
}

const art: Record<"device" | "switch" | "code", ReactNode> = {
  device: (
    <>
      <ellipse cx="80" cy="60" rx="70" ry="48" strokeDasharray="2 4" />
      <rect x="44" y="26" width="72" height="46" rx="3" />
      <rect x="50" y="32" width="60" height="34" rx="1" />
      <path d="M34 80h92l10 12H24z" />
      <path d="M70 86h20" />
      <path d="M60 46h40M60 52h28" />
    </>
  ),
  switch: (
    <>
      {[0, 6, 12, 18].map((o) => (
        <rect
          key={o}
          x={36 + o}
          y={38 - o}
          width="76"
          height="38"
          rx="19"
          opacity={1 - o / 24}
        />
      ))}
      <circle cx="55" cy="57" r="13" />
      <circle cx="55" cy="57" r="6" strokeDasharray="2 3" />
    </>
  ),
  code: (
    <>
      <path d="M52 14h44l14 14v74H52z" />
      <path d="M96 14v14h14" />
      <path d="M62 36h28M62 44h38M62 52h20" />
      <path d="M72 66l-9 9 9 9M90 66l9 9-9 9M84 62l-6 26" />
      <path d="M40 24v86h60" strokeDasharray="2 4" />
    </>
  ),
};

export function LineArt({ kind }: { kind: keyof typeof art }) {
  return (
    <svg
      viewBox="0 0 160 120"
      aria-hidden="true"
      className="h-40 w-auto text-black/70"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {art[kind]}
    </svg>
  );
}
