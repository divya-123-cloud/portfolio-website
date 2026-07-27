function Hero() {
  return (
    <section
      id="home"
      className="bg-slate-950 text-white min-h-screen flex items-center"
    >
      <div className="max-w-6xl mx-auto px-8 grid md:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <div>
          <p className="text-cyan-400 text-lg mb-3">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Divya Rane
          </h1>

          <h2 className="text-2xl mt-4 text-gray-300">
            MCA Student | Java Full Stack Developer
          </h2>

          <p className="mt-6 text-gray-400 leading-8">
            Passionate about developing scalable web applications and solving
            real-world problems using Java, Spring Boot, React, and MySQL.
            Continuously learning and building impactful projects.
          </p>

          <div className="mt-8 flex gap-4">
            <a
              href="#projects"
              className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-xl font-semibold transition"
            >
              View Projects
            </a>

            <a
              href="Divya-S-Rane-Resume.pdf"
              target="_blank"
              className="border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white px-6 py-3 rounded-xl font-semibold transition"
            >
              Download Resume
            </a>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex justify-center">
          <img
            src="/profle.jpeg"
            alt="Profile"
            className="w-80 h-80 rounded-full object-cover border-4 border-cyan-500 shadow-2xl"
          />
        </div>

      </div>
    </section>
  );
}

export default Hero;