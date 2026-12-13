import React from "react";
import { Container, Row, Col } from "react-bootstrap";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={12} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              PRACTICAL <span className="purple">AI ENGINEERING</span>
            </h1>
            <p className="home-about-body">
              Ahmed Ridha Lazhari is a third-year Artificial Intelligence
              engineering student at ESPRIT in Tunisia, focused on turning AI
              techniques into practical, reliable applications.
              <br />
              <br />
              Current work explores{" "}
              <b className="purple">
                local language models, computer vision, and model integration
              </b>
              .
              <br />
              <br />
              Software foundations in data workflows, APIs, and application
              development help move these ideas into useful tools.
              <br />
              <br />
              Core tools include{" "}
              <b className="purple">Python, Rust, C++, and ONNX Runtime</b>,
              alongside the web and data technologies needed to deliver
              complete AI applications.
            </p>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
