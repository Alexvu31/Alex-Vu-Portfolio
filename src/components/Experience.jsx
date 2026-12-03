import { Award, Briefcase, Download } from "lucide-react";
import { useState } from "react";

const leadershipItems = [
  {
    badge: "1st Place",
    date: "Hackathon",
    title: "CIPS / IBM Hackathon Winner",
    org: "Shadow Branch Analyzer",
    points: [
      "Built a shadow branch analyzing application that reads export files and outputs shadow branch contents as a clean chat log.",
      "Collaborated under tight hackathon deadlines with rapid prototyping and conflict-free team coordination."
    ]
  },
  {
    badge: "2nd Place",
    date: "Hackathon",
    title: "AWS CI/CD Hackathon",
    org: "AI Security & Red Teaming",
    points: [
      "Won second place by red-teaming an Ollama chatbot that parses and stores multiple PDF files.",
      "Identified prompt-injection and document-parsing vulnerabilities and integrated chaos/security testing."
    ]
  },
  {
    badge: "Capstone Lead",
    date: "09.2026 – 12.2026",
    title: "Team Lead — Ottawa Food Bank Capstone",
    org: "Wrap Around Support Initiative",
    points: [
      "Took a leadership role delegating tasks and assignments across the team.",
      "Owned customer satisfaction by taking initiative in and outside stakeholder meetings."
    ]
  },
  {
    badge: "3x Elected",
    date: "Algonquin College",
    title: "Class Representative",
    org: "Student–Faculty Liaison",
    points: [
      "Served as Class Representative three times, managing student-faculty relationships via council meetings and socials.",
    ]
  }
];

const workItems = [
  {
    badge: "Engineering",
    date: "05.2016 – 10.2016",
    title: "Engineering Assistant",
    org: "City of Ottawa • Kanata, ON",
    points: [
      "Created utility mapping using Bentley MicroStation CAD.",
      "Updated infrastructure records from vault engineering plans and Geo Ottawa as-built modifications.",
      "Conducted engineering field checks and performed quality control on existing and new mapping."
    ]
  },
  {
    badge: "Leadership",
    date: "06.2015 – 05.2016",
    title: "Key Holder",
    org: "Godiva • Kanata, ON",
    points: [
      "Coached, mentored, and trained staff using structured teaching exercises to maximize performance.",
      "Delegated store tasks to optimize productivity and sales while resolving customer concerns with urgency."
    ]
  },
  {
    badge: "2x Employee of the Month",
    date: "01.2014 – 02.2015",
    title: "Cashier / Sales Associate",
    org: "Wal-Mart • Kanata, ON",
    points: [
      "Awarded Employee of the Month twice for outstanding customer service and operational efficiency."
    ]
  }
];

function Experience() {
  const [tab, setTab] = useState("leadership");
  const items = tab === "leadership" ? leadershipItems : workItems;

  return (
    <section id="experience" className="section">
      <div className="section-container">
        <div className="section-heading" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 16 }}>
          <div>
            <span className="section-kicker">
              <Award size={14} />
              Track Record
            </span>
            <h2>Experience &amp; Leadership</h2>
          </div>

          <a
            href="/Alex-Vu-Resume.docx"
            download="Alex-Vu-Resume.docx"
            className="btn secondary"
          >
            <Download size={16} />
            Download Resume (.docx)
          </a>
        </div>

        <div className="experience-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "leadership"}
            className={`tab-btn ${tab === "leadership" ? "active" : ""}`}
            onClick={() => setTab("leadership")}
          >
            <Award size={14} style={{ display: "inline", marginRight: 6 }} />
            Hackathons &amp; Leadership
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "work"}
            className={`tab-btn ${tab === "work" ? "active" : ""}`}
            onClick={() => setTab("work")}
          >
            <Briefcase size={14} style={{ display: "inline", marginRight: 6 }} />
            Employment History
          </button>
        </div>

        <div className="exp-grid">
          {items.map((item) => (
            <article className="exp-card" key={item.title}>
              <div className="exp-meta">
                <span className="exp-badge">{item.badge}</span>
                <span className="exp-date">{item.date}</span>
              </div>
              <h3>{item.title}</h3>
              <div className="exp-org">{item.org}</div>
              <ul className="exp-list">
                {item.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
