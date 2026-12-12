const base =
  "inline-flex items-center justify-center rounded-full whitespace-nowrap transition-[background-color,color,box-shadow] active:scale-[0.98]";
const dark = "bg-black text-white hover:bg-[#292524]";
const light =
  "bg-white text-black shadow-[0_0_0_0.5px_rgba(0,0,0,0.125),0_1px_1px_rgba(0,0,0,0.04),0_2px_4px_rgba(0,0,0,0.04)] hover:bg-[#f5f3f1]";

export const pillClass = `${base} h-9 px-3.5 text-[14px] leading-[21px]`;
export const pillDark = `${pillClass} ${dark}`;
export const pillLight = `${pillClass} ${light}`;

const large = `${base} h-11 px-5 text-[16px] leading-[24px]`;
export const buttonDark = `${large} ${dark}`;
export const buttonLight = `${large} ${light}`;
