import React from "react";
import { Container, Row, Col } from "react-bootstrap";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={12} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              MY APPROACH TO{" "}
              <span className="purple">AI ENGINEERING</span>
            </h1>
            <p className="home-about-body">
              I’m Ahmed Ridha Lazhari, a third-year Artificial Intelligence
              engineering student at ESPRIT in Tunisia.
              <br />
              <br />
              My focus is
              <b className="purple"> applied AI engineering</b>, especially
              local language models, computer vision, and practical model
              integration.
              <br />
              <br />
              I build the software around AI systems too: data workflows,
              APIs, and applications that make models useful in practice.
              <br />
              <br />
              My core tools include{" "}
              <b className="purple">Python, Rust, C++, and ONNX Runtime</b>,
              alongside the web and data technologies used to deliver complete
              AI applications.
            </p>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
