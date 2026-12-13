import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import leaf from "../../Assets/Projects/leaf.png";
import editor from "../../Assets/Projects/codeEditor.png";
import chatify from "../../Assets/Projects/chatify.png";
import bitsOfCode from "../../Assets/Projects/blog.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={chatify}
              isBlog={false}
              title="Mieruka"
              description="A household energy-monitoring prototype that visualizes appliance consumption, highlights potential waste, and provides utility-level aggregate views using simulated readings."
              ghLink="https://github.com/celeste-strawberries/Mieruka"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={bitsOfCode}
              isBlog={false}
              title="YT2PDF"
              description="Extracts representative frames from online videos and assembles them into presentation PDFs."
              ghLink="https://github.com/celeste-strawberries/YT2PDF"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={editor}
              isBlog={false}
              title="White-hat"
              description="An in-progress self-hosted local language-model service with tool use, persistent memory, and an optional Discord interface."
              ghLink="https://github.com/celeste-strawberries/white-hat"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={leaf}
              isBlog={false}
              title="Kitty-PC"
              description="An Android phone-to-PC controller with pointer, keyboard, gamepad controls, and optional screen streaming."
              ghLink="https://github.com/celeste-strawberries/Kitty-PC"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
