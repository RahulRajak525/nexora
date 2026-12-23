import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge must know the custom font-size tokens. Otherwise it
 * treats `text-display-xl` as a color and drops it next to `text-fg`.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "display-2xl",
            "display-xl",
            "display-lg",
            "display-md",
            "title-lg",
            "title-md",
            "title-sm",
            "lead",
            "body",
            "small",
            "caption",
          ],
        },
      ],
      shadow: [{ shadow: ["glow"] }],
    },
  },
});

/** Merge conditional class names and resolve Tailwind conflicts. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
