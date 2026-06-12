function Skills() {
  return (
    <section id="skills" className="bg-slate-950 text-white py-20 px-8">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-12">
          My Skills
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {/* Languages */}
          <div className="bg-slate-900 p-6 rounded-2xl shadow-lg hover:scale-105 duration-300">
            <h3 className="text-2xl font-semibold text-cyan-400 mb-4">
              Languages
            </h3>
            <ul className="space-y-2 text-gray-300">
              <li>Java</li>
              <li>Python</li>
              <li>JavaScript</li>
              <li>PHP</li>
              <li>SQL</li>
            </ul>
          </div>

          {/* Frontend */}
          <div className="bg-slate-900 p-6 rounded-2xl shadow-lg hover:scale-105 duration-300">
            <h3 className="text-2xl font-semibold text-cyan-400 mb-4">
              Frontend
            </h3>
            <ul className="space-y-2 text-gray-300">
              <li>HTML</li>
              <li>CSS</li>
              <li>Bootstrap</li>
              <li>React</li>
            </ul>
          </div>

          {/* Backend */}
          <div className="bg-slate-900 p-6 rounded-2xl shadow-lg hover:scale-105 duration-300">
            <h3 className="text-2xl font-semibold text-cyan-400 mb-4">
              Backend
            </h3>
            <ul className="space-y-2 text-gray-300">
              <li>Java</li>
              <li>Spring Boot</li>
              <li>REST APIs</li>
              <li>PHP</li>
            </ul>
          </div>

          {/* Database */}
          <div className="bg-slate-900 p-6 rounded-2xl shadow-lg hover:scale-105 duration-300">
            <h3 className="text-2xl font-semibold text-cyan-400 mb-4">
              Database
            </h3>
            <ul className="space-y-2 text-gray-300">
              <li>MySQL</li>
              <li>phpMyAdmin</li>
            </ul>
          </div>

          {/* Tools */}
          <div className="bg-slate-900 p-6 rounded-2xl shadow-lg hover:scale-105 duration-300">
            <h3 className="text-2xl font-semibold text-cyan-400 mb-4">
              Tools
            </h3>
            <ul className="space-y-2 text-gray-300">
              <li>VS Code</li>
              <li>Postman</li>
              <li>Git</li>
              <li>Maven</li>
              <li>XAMPP</li>
            </ul>
          </div>

          {/* Soft Skills */}
          <div className="bg-slate-900 p-6 rounded-2xl shadow-lg hover:scale-105 duration-300">
            <h3 className="text-2xl font-semibold text-cyan-400 mb-4">
              Soft Skills
            </h3>
            <ul className="space-y-2 text-gray-300">
              <li>Problem Solving</li>
              <li>Team Collaboration</li>
              <li>Communication</li>
              <li>Adaptability</li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Skills;