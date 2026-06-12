function Navbar() {
  return (
    <nav className="bg-slate-950 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-6xl mx-auto px-8 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-cyan-400">
          Divya Rane
        </h1>

        {/* Navigation Links */}
        <ul className="flex space-x-8 text-gray-300">
          <li>
            <a href="#home" className="hover:text-cyan-400 duration-300">
              Home
            </a>
          </li>

          <li>
            <a href="#about" className="hover:text-cyan-400 duration-300">
              About
            </a>
          </li>

          <li>
            <a href="#skills" className="hover:text-cyan-400 duration-300">
              Skills
            </a>
          </li>

          <li>
            <a href="#projects" className="hover:text-cyan-400 duration-300">
              Projects
            </a>
          </li>

          <li>
            <a href="#experience" className="hover:text-cyan-400 duration-300">
              Experience
            </a>
          </li>

          <li>
            <a href="#certifications" className="hover:text-cyan-400 duration-300">
              Certifications
            </a>
          </li>

          <li>
            <a href="#contact" className="hover:text-cyan-400 duration-300">
              Contact
            </a>
          </li>
        </ul>

      </div>
    </nav>
  );
}

export default Navbar;