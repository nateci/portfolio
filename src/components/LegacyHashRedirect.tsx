"use client";

import { useEffect } from "react";

// The 3D site used to live at "/", so links like "/#/projects/kepler" are out
// in the wild. Forward them to the same view under /explore. Plain section
// anchors ("#work") have no slash and stay on this page.
export function LegacyHashRedirect() {
  useEffect(() => {
    const { hash } = window.location;
    if (hash.startsWith("#/")) window.location.replace(`/explore${hash}`);
  }, []);
  return null;
}
