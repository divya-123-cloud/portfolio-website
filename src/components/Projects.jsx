function Projects() {
  return (
    <section id="projects" className="bg-slate-900 text-white py-20 px-8">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-12">
          Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-slate-900 p-6 rounded-2xl shadow-lg hover:scale-105 duration-300">
            <h3 className="text-2xl font-semibold text-cyan-400 mb-4">
              <a href="https://github.com/divya-123-cloud/Banking-System-SpringBoot">
              Banking System</a>
            </h3>
            <p className="text-gray-300">
              Built with Spring Boot and MySQL. Features include User registration, login, account creation, fund transfer, deposit, withdrawal, balance enquiry etc.
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl shadow-lg hover:scale-105 duration-300">
            <h3 className="text-2xl font-semibold text-cyan-400 mb-4">
             <a href="https://github.com/divya-123-cloud/Time-Tracker-for-Freelancer"> Time Tracker for FreeLancers</a>
            </h3>
            <p className="text-gray-300">
              Helps users manage expenses, track budgets, and view monthly analytics.
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl shadow-lg hover:scale-105 duration-300">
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