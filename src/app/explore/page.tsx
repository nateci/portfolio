import type { Metadata } from "next";
import { SceneCanvas } from "@/components/SceneCanvas";
import { AppShell } from "@/components/app/AppShell";

// The navigable 3D site: pick a project, role, or section and the camera flies
// there. The default scrolling page is at /.
export const metadata: Metadata = {
  title: "Explore in 3D · Nate Cirino",
  alternates: { canonical: "/explore" },
};

export default function Explore() {
  return (
    <>
      <SceneCanvas mode="nav" />
      <AppShell />
    </>
  );
}
