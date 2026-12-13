import React from "react";
import { Col, Row } from "react-bootstrap";

const tools = [
  "Git/GitHub", "Docker", "CMake", "Gradle", "Hatch", "JBang",
  "Visual Studio", "electron-builder", "Vercel",
];

function Toolstack() {
  return (
    <Row className="skill-groups">
      <Col className="skill-group-column">
        <ul className="skill-tags tool-tags">
          {tools.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      </Col>
    </Row>
  );
}

export default Toolstack;
