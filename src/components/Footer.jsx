function Footer() {
  return (
    <footer className="bg-slate-950 text-gray-400 py-8 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center">

        <div className="mb-4 md:mb-0">
          <h2 className="text-xl font-bold text-cyan-400">
            Divya Rane
          </h2>
          <p className="mt-2 text-sm">
            MCA Student | Java Full Stack Developer | Web Developer
          </p>
        </div>

        <div className="flex space-x-6">
          <a
            href="https://github.com/divya-123-cloud"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 duration-300"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/in/divya-rane-9872b3237"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 duration-300"
          >
            LinkedIn
          </a>

          <a
            href="mailto:drane859@gmail.com"
            className="hover:text-cyan-400 duration-300"
          >
            Email
          </a>
        </div>

      </div>

      <div className="text-center mt-6 text-sm text-gray-500">
        © {new Date().getFullYear()} Divya Rane. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;