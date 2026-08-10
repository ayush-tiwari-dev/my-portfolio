function Skills() {
  const skills = [
    {
      icon: "🐍",
      title: "Python",
      text: "Core Python, OOP, problem solving and DSA"
    },
    {
      icon: "⚡",
      title: "Django",
      text: "Backend development, REST APIs and CRUD applications"
    },
    {
      icon: "⚛️",
      title: "React",
      text: "Reusable components, hooks, state management and API integration"
    },
    {
      icon: "🟨",
      title: "JavaScript",
      text: "ES6+, DOM, APIs, asynchronous programming and modern JavaScript"
    },
    {
      icon: "🗄️",
      title: "MySQL",
      text: "Database design, joins, queries and data management"
    },
    {
      icon: "🔗",
      title: "REST API",
      text: "Creating and consuming APIs with frontend-backend integration"
    }
  ];

  return (
    <section className="skills" id="skills">
      <div className="section-container">

        <div className="section-heading">
          <span>MY SKILLS</span>
          <h2>Technologies I Work With</h2>
          <p>
            I use these technologies to build modern, scalable and
            user-friendly web applications.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>

              <div className="skill-icon">
                {skill.icon}
              </div>

              <h3>{skill.title}</h3>

              <p>{skill.text}</p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;