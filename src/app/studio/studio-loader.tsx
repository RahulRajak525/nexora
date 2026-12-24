"use client";

import dynamic from "next/dynamic";

const Studio = dynamic(() => import("./studio"), { ssr: false });

export function StudioLoader() {
  return <Studio />;
}
