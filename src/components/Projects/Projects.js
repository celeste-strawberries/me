import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import { FiCpu, FiSmartphone, FiVideo, FiZap } from "react-icons/fi";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          Selected <strong className="purple">Projects</strong>
        </h1>
        <p style={{ color: "white" }}>
          A few systems I’ve been building across AI, media, mobile, and IoT.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              icon={FiZap}
              category="Energy monitoring · IoT"
              title="Mieruka"
              description="A household energy-monitoring prototype that visualizes appliance consumption, highlights potential waste, and provides utility-level aggregate views using simulated readings."
              techStack={[
                "Python",
                "Django",
                "React",
                "TypeScript",
                "MQTT",
                "C++",
              ]}
              ghLink="https://github.com/celeste-strawberries/Mieruka"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              icon={FiVideo}
              category="Video processing · Python"
              title="YT2PDF"
              description="Extracts representative frames from online videos and assembles them into presentation PDFs."
              techStack={["Python", "yt-dlp", "FFmpeg", "OpenCV", "ReportLab"]}
              ghLink="https://github.com/celeste-strawberries/YT2PDF"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              icon={FiCpu}
              category="Local AI · In progress"
              title="White-hat"
              description="An in-progress self-hosted local language-model service with tool use, persistent memory, and an optional Discord interface."
              techStack={["Rust", "Axum", "SQLite", "LM Studio", "Python"]}
              ghLink="https://github.com/celeste-strawberries/white-hat"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              icon={FiSmartphone}
              category="Android · Desktop control"
              title="Kitty-PC"
              description="An Android phone-to-PC controller with pointer, keyboard, gamepad controls, and optional screen streaming."
              techStack={["Kotlin", "Jetpack Compose", "Python"]}
              ghLink="https://github.com/celeste-strawberries/Kitty-PC"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
