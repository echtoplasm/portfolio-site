
export default function Home() {
  const projects = [
    {
      title: "BlazerAI",
      description: "Students struggled to find information across 3000+ pages of institutional content using traditional search. Built a production RAG chatbot with vector similarity search and Claude 3.5 integration to enable semantic queries. Deployed on Heroku using PERN stack with PostgreSQL and pgvector.",
      tech: ["PostgreSQL", "Express", "React", "Node.js", "pgvector", "Claude API"],
      github: "https://github.com/echtoplasm/handBooky-frontend",
      live: "https://blazerai-demo.herokuapp.com",
      highlight: "Heroku's Back to School AI Challenge"
    },
    {
      title: "gshell",
      description: "Built a customizable system monitor for Linux to provide real-time resource tracking with user-configurable themes and visual customization. Written in C++ for performance and published to the AUR for community use.",
      tech: ["C++", "Linux", "Kitty Terminal"],
      github: "https://github.com/echtoplasm/gshell",
      aur: "https://aur.archlinux.org/packages/gshell",
      highlight: "Linux Open Source Contribution"
    },
    {
      title: "StageThree",
      description: "Event planners struggle to visualize stage layouts before physical setup. Built a 3D plotting application with real-time Three.js rendering to preview spatial arrangements and prevent costly setup mistakes.",
      tech: ["Three.js", "PostgreSQL", "Express", "React", "Node.js", "Typescript"],
      github: "https://github.com/echtoplasm/stagethree",
      status: "In development",
      highlight: "3D Event Planning Tool",
    },
    {
      title: "Gnosis",
      description: "Desktop application for SSH and Docker management built with Electron. Provides unified interface for system administration tasks.",
      tech: ["Electron", "Node.js"],
      github: "https://github.com/echtoplasm/remote-management-electron",
      highlight: "Cross-platform Desktop App"
    }
  ]

  const skills = [
    {
      skillName: "JavaScript",
      logo: <i className="devicon-javascript-plain"></i>
    },
    {
      skillName: "TypeScript",
      logo: <i className="devicon-typescript-plain"></i>

    },
    {
      skillName: "C++",
      logo: <i className="devicon-cplusplus-plain"></i>
    },
    {
      skillName: "React",
      logo: <i className="devicon-react-original"></i>
    },
    {
      skillName: "Node.js",
      logo: <i className="devicon-nodejs-plain"></i>

    },
    {
      skillName: "Express",
      logo: <i className="devicon-express-original"></i>

    },
    {
      skillName: "PostgreSQL",
      logo: <i className="devicon-postgresql-plain"></i>

    },
    {
      skillName: "Three.js",
      logo: <i className="devicon-threejs-original"></i>

    },
    {
      skillName: "Electron",
      logo: <i className="devicon-electron-original"></i>

    },
    {
      skillName: "Docker",
      logo: <i className="devicon-docker-plain"></i>

    },
    {
      skillName: "Linux",
      logo: <i className="devicon-archlinux-plain"></i>

    },
    {
      skillName: "Git",
      logo: <i className="devicon-git-plain"></i>

    },
    {
      skillName: "Neovim",
      logo: <i className="devicon-neovim-plain"></i>

    },
    {
      skillName: "Github Actions",
      logo: <i className="devicon-githubactions-plain"></i>
    },
    {
      skillName: "MySQL",
      logo: <i className="devicon-mysql-original"></i>
    },
    {
      skillName: "Knex",
      logo: <i className="devicon-knexjs-original"></i>
    },
    {
      skillName: "Heroku",
      logo: <i className="devicon-heroku-original"></i>
    }
  ];

  return (

    <main className="min-h-screen bg-zinc-950 text-zinc-50">
      <nav className="fixed top-0 left-0 right-0 bg-zinc-950/95 backdrop-blur-sm border-b border-zinc-800 z-50">
        <div className="max-w-4xl mx-auto px-8 py-4 flex gap-8">
          <a href="#about" className="text-zinc-400 hover:text-zinc-50 hover:border-b-2 hover:border-orange-700 transition">About</a>
          <a href="#skills" className="text-zinc-400 hover:text-zinc-50 hover:border-b-2 hover:border-orange-700 transition">Skills</a>
          <a href="#projects" className="text-zinc-400 hover:text-zinc-50 hover:border-b-2 hover:border-orange-700 transition">Projects</a>
          <a href="#contact" className="text-zinc-400 hover:text-zinc-50 hover:border-b-2 hover:border-orange-700 transition">Contact</a>
        </div>
      </nav>
      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-8 py-24">
        <h1 className="text-6xl font-bold mb-4">Zachary Massey</h1>
        <p className="text-xl text-zinc-400">
          Systems programmer and full-stack developer building production applications
        </p>
        <div className="mt-4">
          <a
            href="/fullstack-resume-zachary-massey.pdf"
            download
            className="bg-orange-700 rounded-lg p-2 transition mt-4"
          >
            Resume ↓
          </a>
        </div>
      </section>


      <section id="about" className="max-w-4xl mx-auto px-8 py-8">
        <h2 className="text-3xl font-bold mb-6">About</h2>
        <p className="text-lg text-zinc-300 leading-relaxed mb-8">
          I'm Zach Massey, a computer science student at AB-Tech with focus on systems programming and full-stack development. I develop on Arch Linux using Neovim and enjoy understanding systems from the kernel level up to application architecture. Currently building production applications with the PERN stack while maintaining open-source contributions to the Linux community. In my free time, I play Magic: The Gathering, game, and lift weights.
        </p>

        <div id="skills">
          <h3 className="text-xl font-semibold mb-4 text-zinc-400">Technical Skills</h3>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span key={skill.skillName} className="text-md bg-zinc-900 text-zinc-300 px-4 py-2 rounded mx-1">
                {skill.skillName} {skill.logo}
              </span>
            ))}
          </div>
        </div>
      </section>


      <section id="projects" className="max-w-4xl mx-auto px-8 py-16">
        <h2 className="text-3xl font-bold mb-12">Projects</h2>


        <div className="space-y-16">
          {projects.map((project) => (
            <div key={project.title} className="border border-zinc-800 rounded-lg p-8 hover:border-zinc-700 transition">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-2xl font-bold">{project.title}</h3>
                {project.highlight && (
                  <span className="text-sm bg-orange-700 text-zinc-50 px-3 py-1 rounded-full">
                    {project.highlight}
                  </span>
                )}
              </div>

              <p className="text-zinc-300 mb-6 leading-relaxed">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech) => (
                  <span key={tech} className="text-sm text-zinc-400 bg-zinc-900 px-3 py-1 rounded">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                {project.github && (
                  <a href={project.github} className="text-zinc-400 hover:text-zinc-50 transition">
                    GitHub →
                  </a>
                )}
                {project.live && (
                  <a href={project.live} className="text-zinc-400 hover:text-zinc-50 transition">
                    Live Demo →
                  </a>
                )}
                {project.aur && (
                  <a href={project.aur} className="text-zinc-400 hover:text-zinc-50 transition">
                    AUR Package →
                  </a>
                )}
                {project.status && (
                  <span className="text-zinc-500 italic">{project.status}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>


      <section id="contact" className="max-w-4xl mx-auto px-8 py-16">
        <h2 className="text-3xl font-bold mb-6">Contact</h2>
        <section id="contact" className="max-w-4xl mx-auto px-8 py-16">
          <h2 className="text-3xl font-bold mb-6">Contact</h2>
          <form action="https://formspree.io/f/mlgzgewl" method="POST" className="flex flex-col gap-4 max-w-lg mb-8">
            <input
              type="text"
              name="name"
              placeholder="Name"
              required
              className="bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-zinc-50 placeholder-zinc-500 focus:outline-none focus:border-zinc-600"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              className="bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-zinc-50 placeholder-zinc-500 focus:outline-none focus:border-zinc-600"
            />
            <textarea
              name="message"
              placeholder="Message"
              rows={4}
              required
              className="bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-zinc-50 placeholder-zinc-500 focus:outline-none focus:border-zinc-600"
            />
            <button type="submit" className="bg-orange-700 text-zinc-50 rounded-lg px-6 py-2 hover:bg-orange-600 transition w-fit">
              Send →
            </button>
          </form>
          <div className="flex gap-6 text-zinc-400">
            <a href="https://github.com/echtoplasm" className="hover:text-zinc-50 transition">GitHub</a>
            <a href="mailto:zacharyamassey@gmail.com" className="hover:text-zinc-50 transition">Email</a>
            <a href="https://www.linkedin.com/in/zachary-massey-5b8715259/" className="hover:text-zinc-50 transition">LinkedIn</a>
            <a href="https://dev.to/echtoplasm" className="hover:text-zinc-50 transition">Dev.to</a>
          </div>
        </section>

      </section>
    </main>
  )
}
