import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Agents } from "@/components/sections/Agents";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <Hero />
      <About />
      <Agents />
      <Experience />
      <Projects />
      <Contact />
    </main>
  );
}
