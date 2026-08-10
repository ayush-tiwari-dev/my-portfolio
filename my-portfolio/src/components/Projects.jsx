function Projects() {
  const projects = [
     {
  title: "Hospital Management System",
  description:
    "A web-based hospital management system for managing doctors, patients, appointments and hospital operations.",
  technologies: ["Python", "Django", "React", "MySQL"],
  github:
    "https://github.com/ayush-tiwari-dev/HospitalManagementSys",
},
    {
      title: "Library Management System",
      description:
        "A management system for handling books, users and library-related operations.",
      technologies: ["Python", "Django", "MySQL"],
      github:
        "https://github.com/ayush-tiwari-dev/laibrary-manegment-system",
    },
    {
      title: "Restaurant Management",
      description:
        "A web-based restaurant management project designed to manage restaurant operations.",
      technologies: ["Python", "Django", "MySQL"],
      github:
        "https://github.com/ayush-tiwari-dev/Restorent-manegment",
    },
    {
      title: "Product Category",
      description:
        "A product and category management application with CRUD functionality.",
      technologies: ["Python", "Django", "MySQL"],
      github:
        "https://github.com/ayush-tiwari-dev/Product-Category",
    },
    {
      title: "My First Project",
      description:
        "My initial development project while learning and practicing programming concepts.",
      technologies: ["Python"],
      github:
        "https://github.com/ayush-tiwari-dev/my-first-project",
    },
  ];

  return (
    <section className="projects" id="projects">
      <div className="section-container">

        <div className="section-heading">
          <span>MY WORK</span>

          <h2>Featured Projects</h2>

          <p>
            Here are some of the projects I have built while developing
            my skills in Python, Django, React and web development.
          </p>
        </div>

        <div className="projects-grid">

          {projects.map((project, index) => (
            <div className="project-card" key={index}>

              <div className="project-top">
                <div className="project-number">
                  0{index + 1}
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="github-icon"
                >
                  ↗
                </a>
              </div>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="tech-list">
                {project.technologies.map((tech, techIndex) => (
                  <span key={techIndex}>
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                View on GitHub →
              </a>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;