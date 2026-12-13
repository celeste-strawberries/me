import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi everyone! I’m <span className="purple">Ahmed Ridha Lazhari</span>{" "}
            from <span className="purple">Tunisia</span>.
            <br />
            I’m a third-year engineering student in{" "}
            <span className="purple">Artificial Intelligence</span> at{" "}
            <span className="purple">ESPRIT</span>, class 3AI5.
            <br />
            I build practical AI and software systems, from local language-model
            tooling to hardware-connected prototypes.
            <br />
            <br />
            Outside of coding, I love engaging in activities that keep me
            creative and inspired:
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Building AI and software projects
            </li>
            <li className="about-activity">
              <ImPointRight /> Exploring local language models
            </li>
            <li className="about-activity">
              <ImPointRight /> Working on IoT and hardware prototypes
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Build useful systems, learn continuously, and make a difference."{" "}
          </p>
          <footer className="blockquote-footer">Ahmed Ridha</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
