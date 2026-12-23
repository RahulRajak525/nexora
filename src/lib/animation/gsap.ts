"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { gsapEase } from "./tokens";

/*
 * Single GSAP entry point. Import gsap from here, never from "gsap",
 * so plugins are registered exactly once and defaults stay consistent.
 */

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);
  gsap.defaults({ ease: gsapEase.outExpo, duration: 0.9 });
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
