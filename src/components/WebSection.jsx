import authorImage from "../assets/author.jpg";
import { Code, Globe, Mail } from "lucide-react";

function NavBar() {
  return (
    <nav className="flex items-center justify-between px-6 md:px-20 py-4 border-b border-gray-200">

      {/* Logo */}
      <h1 className="text-2xl font-bold">hh.</h1>

      {/* Button group */}
      <div className="flex items-center gap-2 md:gap-4">

        <button className="border border-gray-400 rounded-full px-4 md:px-6 py-2 text-sm">
          Log in
        </button>

        <button className="bg-neutral-900 text-white rounded-full px-4 md:px-6 py-2 text-sm">
          Sign up
        </button>

      </div>
    </nav>
  );
}



function HeroSection() {
  return (
    <section className="flex flex-col md:flex-row items-center gap-8 px-6 md:px-20 py-12">

      {/* Part 1: Introduction */}
      <div className="w-full md:w-1/3 text-center md:text-right">

        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Stay Informed, Stay Inspired
        </h1>

        <p className="text-gray-600">
          Discover a World of Knowledge at Your
          Fingertips. Your Daily Dose of Inspiration
          and Information.
        </p>

      </div>

      {/* Part 2: Author image */}
      <div className="w-full md:w-1/3">

        <img
          src={authorImage}
          alt="Winia N."
          className="w-full rounded-2xl object-cover"
        />

      </div>

      {/* Part 3: Author information */}
      <div className="w-full md:w-1/3">

        <p className="text-gray-500 mb-2">
          — Author
        </p>

        <h2 className="text-2xl font-bold mb-4">
          Thompson P.
        </h2>

        <p className="text-gray-600 mb-4">
          I am a pet enthusiast and freelance writer
          who specializes in animal behavior and care.
          With a deep love for cats, I enjoy sharing
          insights on feline companionship and wellness.
        </p>

        <p className="text-gray-600">
          When I'm not writing, I spend time volunteering
          at my local animal shelter, helping cats find
          loving homes.
        </p>

      </div>

    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-stone-100 flex flex-col md:flex-row items-center justify-between gap-4 px-6 md:px-20 py-8">

      {/* Contact section */}
      <div className="flex items-center gap-4">
        <p className="font-medium">Get in touch</p>
<Globe size={24} />
<Code size={24} />
<Mail size={24} />
      </div>

      {/* Home page link */}
      <a href="/" className="underline font-medium">
        Home page
      </a>

    </footer>
  );
}



export { NavBar, HeroSection, Footer };