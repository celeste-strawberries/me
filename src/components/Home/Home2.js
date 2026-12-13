import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import portfolio from "../../data/portfolio.json";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={12} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>{portfolio.introduction.heading}</h1>
            <div className="home-about-body">
              {portfolio.introduction.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
