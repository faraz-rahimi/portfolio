import Hero from "./_components/(hero)/Hero";
import Footer from "./_components/Footer";
import About from "./_lib/about/about";
import SkillsContent from "./_lib/skills/skills";
import ProjectsContent from "./_lib/projects/explore.project";
import ContactContent from "./_lib/contact/contact";

export default function Home() {
  return (
    <main className="relative z-10 flex min-h-svh flex-col">
      <Hero />

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-6 sm:gap-8 sm:px-6 sm:py-8 [&>section]:py-6! [&>section]:sm:py-8!">
        <div id="about" className="scale-[0.95] origin-top">
          <About />
        </div>

        <div id="skills" className="scale-[0.95] origin-top">
          <SkillsContent />
        </div>

        <div className="scale-[0.95] origin-top">
          <ProjectsContent />
        </div>

        <div className="scale-[0.95] origin-top">
          <ContactContent />
        </div>
      </div>
      <Footer />
    </main>
  );
}
