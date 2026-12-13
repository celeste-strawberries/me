import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import { FiCpu, FiSmartphone, FiVideo, FiZap } from "react-icons/fi";
import portfolio from "../../data/portfolio.json";

const projectIcons = {
  cpu: FiCpu,
  smartphone: FiSmartphone,
  video: FiVideo,
  zap: FiZap,
};

function getProjectIcon(iconName) {
  const Icon = projectIcons[iconName];
  if (!Icon) {
    throw new Error(`Unknown project icon "${iconName}"`);
  }
  return Icon;
}

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">{portfolio.projects.heading}</h1>
        <p style={{ color: "white" }}>{portfolio.projects.description}</p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          {portfolio.projects.items.map((project) => (
            <Col md={4} className="project-card" key={project.title}>
              <ProjectCard
                {...project}
                icon={getProjectIcon(project.icon)}
              />
            </Col>
          ))}
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
