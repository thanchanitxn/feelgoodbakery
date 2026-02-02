// src/app/page.tsx
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Menu from "@/components/Menu";
import HowTo from "@/components/Howto";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="bg-[#121212]">
      <Navbar />
      <section id="home"><Hero /></section>
      <section id="about"><About /></section>
      <section id="product"><Menu /></section>
      <section id="how-to"><HowTo /></section>
      <section id="contact"><Contact /></section>
    </main>
  );
}