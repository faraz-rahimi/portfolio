import SkillsMarquee from "./@components/SkillsMarquee";
import Hero from "./@components/Hero";

export default function Home() {
  return (
    <main className="relative z-10 flex min-h-svh flex-col">
      <Hero />
      <SkillsMarquee />
    </main>
  );
}
