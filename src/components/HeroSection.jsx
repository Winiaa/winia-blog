import authorImage from "../assets/hero.png";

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
          alt="Thompson P."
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

export default HeroSection;