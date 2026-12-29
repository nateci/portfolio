import type { Metadata } from "next";
import { LegacyHashRedirect } from "@/components/LegacyHashRedirect";
import { Nav } from "@/components/Nav";
import { SceneCanvas } from "@/components/SceneCanvas";
import { Hero } from "@/components/Hero";
import { Work } from "@/components/Work";
import { Experience } from "@/components/Experience";
import { Stack } from "@/components/Stack";
import { Contact, Footer } from "@/components/Contact";

// The default view: everything on one scrolling page, with the camera following
// scroll. The navigable 3D version is at /explore.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <LegacyHashRedirect />
      <SceneCanvas mode="scroll" />
      <Nav />
      <main className="flex-1">
        <Hero />
        <Work />
        <Experience />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
