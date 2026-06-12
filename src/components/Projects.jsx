function Projects() {
  return (
    <section id="projects" className="bg-slate-900 text-white py-20 px-8">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-12">
          Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-slate-800 p-6 rounded-2xl">
            <h3 className="text-2xl font-semibold text-cyan-400 mb-4">
              Campus Placement Portal
            </h3>
            <p className="text-gray-300">
              Built with Spring Boot and MySQL. Features include student registration, company management, job applications, and interview scheduling.
            </p>
          </div>

          <div className="bg-slate-800 p-6 rounded-2xl">
            <h3 className="text-2xl font-semibold text-cyan-400 mb-4">
              Smart Expense Tracker
            </h3>
            <p className="text-gray-300">
              Helps users manage expenses, track budgets, and view monthly analytics.
            </p>
          </div>

          <div className="bg-slate-800 p-6 rounded-2xl">
            <h3 className="text-2xl font-semibold text-cyan-400 mb-4">
              Online Quiz System
            </h3>
            <p className="text-gray-300">
              Developed using PHP and MySQL with user authentication and score tracking.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Projects;