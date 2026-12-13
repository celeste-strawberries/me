import React from "react";
import { Container, Row, Col } from "react-bootstrap";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={12} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I’m Ahmed Ridha Lazhari, a third-year Artificial Intelligence
              engineering student at ESPRIT in Tunisia.
              <br />
              <br />
              I’m proficient in
              <i>
                <b className="purple">
                  {" "}
                  Python, Rust, TypeScript, JavaScript, C++, and Kotlin{" "}
                </b>
              </i>
              — and I enjoy building practical AI and software systems.
              <br />
              <br />
              My key areas of interest include developing
              <i>
                <b className="purple">
                  {" "}
                  AI tools, local language-model systems, and IoT prototypes{" "}
                </b>
              </i>
              that connect useful software with the real world.
              <br />
              <br />
              Whenever possible, I love building projects with
              <b className="purple"> Python </b> and modern frameworks like{" "}
              <i>
                <b className="purple">React.js</b> and{" "}
                <b className="purple">Rust</b>.
              </i>
            </p>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
