import React from "react";
import { Col, Row } from "react-bootstrap";
import portfolio from "../../data/portfolio.json";

function Toolstack() {
  return (
    <Row className="skill-groups">
      <Col className="skill-group-column">
        <ul className="skill-tags tool-tags">
          {portfolio.tools.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      </Col>
    </Row>
  );
}

export default Toolstack;
