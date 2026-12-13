import React from "react";
import { Col, Row } from "react-bootstrap";
import portfolio from "../../data/portfolio.json";

function Techstack() {
  return (
    <Row className="skill-groups">
      {portfolio.skills.groups.map((group) => (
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
