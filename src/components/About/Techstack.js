import React from "react";
import { Col, Row } from "react-bootstrap";

const skillGroups = [
  {
    title: "AI engineering & computer vision",
    skills: [
      "Local language models", "ONNX Runtime", "Machine learning",
      "Computer vision", "OpenCV", "NumPy", "pandas", "FFmpeg", "yt-dlp",
      "ReportLab", "discord.py",
    ],
  },
  {
    title: "Languages",
    skills: [
      "Python", "Rust", "TypeScript", "JavaScript", "Kotlin", "Java", "C++",
      "PHP", "SQL", "PowerShell", "GDScript", "DAX",
    ],
  },
  {
    title: "Backend & APIs",
    skills: [
      "Django", "Flask", "Axum", "Tokio", "Node.js", "WebSockets",
      "OpenAPI", "Reqwest", "HTTPX",
    ],
  },
  {
    title: "Frontend & desktop",
    skills: [
      "React", "Vite", "Tailwind CSS", "Electron", "PixiJS", "Jetpack Compose",
      "AndroidX", "Material Components", "Qt 6", "JavaFX", "Bootstrap 5",
      "Textual", "Rich",
    ],
  },
  {
    title: "Data & databases",
    skills: [
      "SQLite", "SQLx", "MySQL/MariaDB", "SQL Server", "Turso", "SQLAlchemy",
      "pyodbc", "SSIS", "Power BI", "pandas", "NumPy",
    ],
  },
  {
    title: "IoT & automation",
    skills: [
      "MQTT", "Embedded C++/Python", "Selenium", "Playwright", "pynput",
      "mss", "vgamepad",
    ],
  },
  {
    title: "Game & multimedia",
    skills: ["Godot 4", "SDL2", "SDL2_mixer"],
  },
];

function Techstack() {
  return (
    <Row className="skill-groups">
      {skillGroups.map((group) => (
        <Col md={6} key={group.title} className="skill-group-column">
          <section className="skill-group">
            <h2>{group.title}</h2>
            <ul className="skill-tags">
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </section>
        </Col>
      ))}
    </Row>
  );
}

export default Techstack;
