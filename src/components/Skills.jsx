import {
  Cloud,
  Code2,
  Cpu,
  Database,
  Globe,
  Shield,
  Wrench
} from "lucide-react";

const skills = [
  {
    icon: Code2,
    title: "Programming Languages",
    technologies: ["Java", "JavaScript", "C++", "C", "Python", "Kotlin", "Bash", "PowerShell"]
  },
  {
    icon: Globe,
    title: "Web & Mobile",
    technologies: ["React", "Node.js", "Tailwind CSS", "FastAPI", "Flask", "Jakarta EE", "Android Studio", "REST APIs"]
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    technologies: ["Microsoft Azure", "AWS", "Google Cloud Console", "Git", "Docker", "MSAL / Google Auth"]
  },
  {
    icon: Database,
    title: "Data & Analytics",
    technologies: ["MySQL", "MySQL Workbench", "SQLite", "ChromaDB", "Power BI"]
  },
  {
    icon: Shield,
    title: "AI, Audio & Security",
    technologies: ["Ollama", "RAG", "Red Teaming", "Librosa CQT", "Viterbi", "Sonic Visualizer"]
  },
  {
    icon: Cpu,
    title: "Systems, Embedded & Tools",
    technologies: ["Linux / Ubuntu", "Windows 10", "QNX Momentics", "Arduino", "Node-RED", "VMware / VirtualBox", "Visual Studio", "Eclipse"]
  }
];

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="section-container">
        <div className="section-heading">
          <span className="section-kicker">
            <Wrench size={14} />
            Tech Stack
          </span>
          <h2>Skills &amp; Tooling</h2>
        </div>

        <div className="skills-grid">
          {skills.map((skill) => {
            const Icon = skill.icon;
            return (
              <div className="skill-card" key={skill.title}>
                <Icon size={28} className="skill-icon" />
                <h3>{skill.title}</h3>
                <div className="technology-list">
                  {skill.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
