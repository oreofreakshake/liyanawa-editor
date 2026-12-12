import { useId } from "react";

export type Brand =
  | "word"
  | "chrome"
  | "edge"
  | "windows"
  | "apple"
  | "safari"
  | "firefox"
  | "brave"
  | "opera"
  | "samsung";

export const brandColors: Record<Brand, string> = {
  word: "#185abd",
  chrome: "#1a73e8",
  edge: "#0c8ad6",
  windows: "#0078d4",
  apple: "#000000",
  safari: "#006cff",
  firefox: "#ff7139",
  brave: "#fb542b",
  opera: "#ff1b2d",
  samsung: "#7882ff",
};

const paths: Record<
  Exclude<Brand, "chrome" | "samsung" | "firefox">,
  string
> = {
  safari:
    "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 1.7a8.3 8.3 0 1 1 0 16.6 8.3 8.3 0 0 1 0-16.6zM16.9 7.1l-3.6 6.2-2.6-2.6zM7.1 16.9l3.6-6.2 2.6 2.6z",
  brave:
    "M12 2 7 3.4 4.4 6.6l.9 3.2-.9 3.1L7 18.8 12 22l5-3.2 2.6-5.9-.9-3.1.9-3.2L17 3.4zm0 7.3 2.6 3.4L12 16.6l-2.6-3.9z",
  opera:
    "M12 2C7 2 3 6.5 3 12s4 10 9 10 9-4.5 9-10-4-10-9-10zm0 2.6c2 0 3.6 3.3 3.6 7.4s-1.6 7.4-3.6 7.4-3.6-3.3-3.6-7.4 1.6-7.4 3.6-7.4z",
  word: "M4 4.5 13.5 3v18L4 19.5zM15 6h4.5a.5.5 0 0 1 .5.5v11a.5.5 0 0 1-.5.5H15v-1.5h3.5v-2H15v-1.5h3.5v-2H15V9.5h3.5v-2H15zM5.6 8.4l1.3 7.2h1.3l1-4.6 1 4.6h1.3l1.3-7.2h-1.2l-.8 4.9-1-4.9H8.6l-1 4.9-.8-4.9z",
  edge: "M21.2 15.6c-.3.2-.7.3-1 .4-1.1.4-2.3.6-3.5.6-4 0-7.4-2.5-7.4-5.6 0-.9.5-1.7 1.3-2.2-3.6.2-4.6 3.9-4.6 6.1 0 6.1 5.6 6.7 6.8 6.7.7 0 1.7-.2 2.3-.4h.1c2.8-1 5-3.1 6.2-5.7.1-.2 0-.3-.2-.2zM10.4 20.5c-.9-.6-1.7-1.4-2.3-2.3-.7-1-1.1-2.1-1.3-3.3-.2-1.6.2-3.3 1.2-4.6.7-.9 1.7-1.6 2.8-1.9 3.2-.9 6.8.6 7.5 3.5.1.4.1.8.1 1.2 0 .3-.1.6-.1.9-.1.3.2.5.5.4 1.6-.9 2.6-2.4 2.6-4.3C21.3 5.4 16.8 2 12 2 6.9 2 2.8 6 2.6 11c-.1 4.5 3.3 8.5 7.8 9.5z",
  windows:
    "M3 3h8.5v8.5H3zM12.5 3H21v8.5h-8.5zM3 12.5h8.5V21H3zM12.5 12.5H21V21h-8.5z",
  apple:
    "M16.37 12.6c-.03-2.5 2.04-3.71 2.13-3.77-1.16-1.7-2.97-1.93-3.61-1.96-1.54-.16-3 .9-3.78.9-.78 0-1.98-.88-3.26-.86-1.67.03-3.22.98-4.08 2.48-1.74 3.02-.45 7.49 1.25 9.94.83 1.2 1.82 2.55 3.12 2.5 1.25-.05 1.72-.81 3.23-.81 1.51 0 1.93.81 3.25.78 1.35-.02 2.2-1.22 3.02-2.42.95-1.39 1.34-2.74 1.37-2.81-.03-.01-2.62-1-2.64-4zM13.9 5.25c.69-.84 1.16-2 1.03-3.16-1 .04-2.2.66-2.92 1.5-.64.74-1.2 1.92-1.05 3.06 1.11.09 2.25-.57 2.94-1.4z",
};

function useMaskId(name: string) {
  return `${name}${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
}

function Chrome() {
  const id = useMaskId("chrome");
  return (
    <g>
      <circle cx="12" cy="12" r="10" fill="currentColor" mask={`url(#${id})`} />
      <mask id={id}>
        <rect width="24" height="24" fill="white" />
        <circle
          cx="12"
          cy="12"
          r="5"
          fill="none"
          stroke="black"
          strokeWidth="1.6"
        />
        {[0, 120, 240].map((angle) => (
          <path
            key={angle}
            d="M12 7.05h10"
            stroke="black"
            strokeWidth="1.6"
            transform={`rotate(${angle} 12 12)`}
          />
        ))}
      </mask>
    </g>
  );
}

function Firefox() {
  const id = useMaskId("firefox");
  return (
    <g fill="currentColor">
      <mask id={id}>
        <rect width="24" height="24" fill="white" />
        <circle cx="13.6" cy="10.4" r="7" fill="black" />
      </mask>
      <circle cx="12" cy="12" r="9.5" mask={`url(#${id})`} />
      <path d="M5.2 3.6 9.6 4.4 6.2 7.6z" />
      <circle cx="13.6" cy="10.4" r="4.4" />
    </g>
  );
}

function Samsung() {
  return (
    <g>
      <circle cx="12" cy="12" r="5.6" fill="currentColor" />
      <ellipse
        cx="12"
        cy="12"
        rx="9.6"
        ry="3.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        transform="rotate(-25 12 12)"
      />
    </g>
  );
}

export function BrandLogo({
  brand,
  className = "size-5",
}: {
  brand: Brand;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      {brand === "chrome" ? (
        <Chrome />
      ) : brand === "firefox" ? (
        <Firefox />
      ) : brand === "samsung" ? (
        <Samsung />
      ) : (
        <path d={paths[brand]} fill="currentColor" fillRule="evenodd" />
      )}
    </svg>
  );
}
