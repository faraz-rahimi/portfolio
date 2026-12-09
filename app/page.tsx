import SkillsMarquee from "./_components/(hero)/SkillsMarquee";
import Hero from "./_components/(hero)/Hero";

export default function Home() {
  return (
    <main className="relative z-10 flex min-h-svh flex-col">
      <Hero />
      <SkillsMarquee />
    </main>
  );
}
