import { Hero } from "@/components/sections/home/hero";
import { ServicesShowcase } from "@/components/sections/home/services-showcase";
import { SelectedWork } from "@/components/sections/home/selected-work";
import { AboutStudio } from "@/components/sections/home/about-studio";
import { Process } from "@/components/sections/home/process";
import { LetsTalk } from "@/components/sections/home/lets-talk";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesShowcase />
      <SelectedWork />
      <AboutStudio />
      <Process />
      <LetsTalk />
    </>
  );
}
