import { Nav } from "@/components/nav";
import { Loader } from "@/components/sections/loader";
import { Hero } from "@/components/sections/hero";
import { Heritage } from "@/components/sections/heritage";
import { Works } from "@/components/sections/works";
import { Projects } from "@/components/sections/projects";
import { Beeri } from "@/components/sections/beeri";
import { Reach } from "@/components/sections/reach";
import { Testimonials } from "@/components/sections/testimonials";
import { Cta } from "@/components/sections/cta";

export default function Home() {
  return (
    <main className="grain">
      <Loader />
      <Nav />
      <Hero />
      <Heritage />
      <Works />
      <Projects />
      <Beeri />
      <Reach />
      <Testimonials />
      <Cta />
    </main>
  );
}
