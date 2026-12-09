import { Projects } from "app/components/projects";
import { Button } from "./components/button";
import { GlitchText } from "./components/glitchText";
import { EntryHero } from "./entry-hero";

export default function Page() {
  return (
    <>
      <EntryHero />
      <Projects />
    </>
  );
}
