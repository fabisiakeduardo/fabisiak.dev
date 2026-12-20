"use client";

import { LangProvider } from "./LangProvider";
import Starfield from "./Starfield";
import Nav from "./Nav";
import Hero from "./Hero";
import About from "./About";
import ProjectsReel from "./ProjectsReel";
import Security from "./Security";
import Experience from "./Experience";
import StackSection from "./StackSection";
import BlogSection from "./BlogSection";
import Footer from "./Footer";
import { CommandShellModal } from "./Terminal";

export default function Site({ posts }) {
  return (
    <LangProvider>
      <Starfield />
      <Nav />
      <CommandShellModal />
      <main id="main">
        <Hero />
        <About />
        <ProjectsReel />
        <Security />
        <Experience />
        <StackSection />
        <BlogSection posts={posts} />
      </main>
      <Footer />
    </LangProvider>
  );
}
