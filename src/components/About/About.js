import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "../Particle";
import Github from "./Github";
import Techstack from "./Techstack";
import Aboutcard from "./AboutCard";
import profilePhoto from "../../Assets/me.png";
import Toolstack from "./Toolstack";

function About() {
  return (
    <>
      {" "}
      <Particle />
      <Container fluid className="about-section">
        <Container>
          <Row
            className="align-items-center"
            style={{ justifyContent: "center", padding: "10px" }}
          >
            <Col
              md={7}
              style={{
                justifyContent: "center",
                paddingTop: "30px",
                paddingBottom: "50px",
              }}
            >
              <h1 style={{ fontSize: "2.1em", paddingBottom: "20px" }}>
                My <strong className="purple">AI Engineering</strong> Focus
              </h1>
              <Aboutcard />
            </Col>
            <Col
              md={5}
              className="about-img"
            >
              <img
                src={profilePhoto}
                alt="Portrait of Ahmed Ridha Lazhari"
                className="img-fluid profile-portrait about-profile-portrait"
              />
            </Col>
          </Row>
          <h1 className="project-heading">
            <strong className="purple">Skills</strong> & Technologies
          </h1>

          <Techstack />

          <h1 className="project-heading">
            <strong className="purple">Tools</strong> & Platforms
          </h1>
          <Toolstack />

          <Github />
        </Container>
      </Container>
    </>
  );
}

export default About;
