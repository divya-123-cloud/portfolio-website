function Certifications() {
  return (
    <section id="certifications" className="bg-slate-950 text-white py-20 px-8">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-12">
          Certifications
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-slate-900 p-6 rounded-2xl shadow-lg hover:scale-105 duration-300">
            <h3 className="text-2xl font-semibold text-cyan-400 mb-3">
              Java Full Stack Development Internship
            </h3>

            <p className="text-gray-300">
              Completed internship with hands-on experience in Java,
              Spring Boot, REST APIs, and MySQL database integration.
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl shadow-lg hover:scale-105 duration-300">
            <h3 className="text-2xl font-semibold text-cyan-400 mb-3">
              Full Stack Web Development Internship
            </h3>

            <p className="text-gray-300">
              Worked on HTML, CSS, JavaScript, React, PHP, and Python
              to build responsive and dynamic web applications.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Certifications;