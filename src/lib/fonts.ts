import { Instrument_Sans, Sora } from "next/font/google";

/** Display: geometric, precise, slightly wide. Headlines and numerals. */
export const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

/** Text: compact grotesk with a width axis. Body, UI and specs. */
export const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
  axes: ["wdth"],
});

export const fontVariables = `${sora.variable} ${instrumentSans.variable}`;
