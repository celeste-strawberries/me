import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Particle from "../Particle";
import Home2 from "./Home2";
import Type from "./Type";
import { AiFillGithub, AiOutlineMail } from "react-icons/ai";
import portfolio from "../../data/portfolio.json";
import generateCv from "../../utils/generateCv";

function Home() {
  const [cvLoading, setCvLoading] = useState(false);
  const [cvError, setCvError] = useState("");

  async function downloadCv() {
    setCvLoading(true);
    setCvError("");
    try {
      const bytes = await generateCv(portfolio);
      const url = URL.createObjectURL(
        new Blob([bytes], { type: "application/pdf" })
      );
      const link = document.createElement("a");
      link.href = url;
      link.download = portfolio.cv.filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (error) {
      console.error("CV generation failed", error);
      setCvError(portfolio.cv.downloadError);
    } finally {
      setCvLoading(false);
    }
  }

  return (
    <section>
      <Container fluid className="home-section" id="home">
        <Particle />
        <Container className="home-content">
          <Row>
            <Col md={7} className="home-header">
              <h1 style={{ paddingBottom: 15 }} className="heading">
                {portfolio.profile.headline}
              </h1>

              <h1 className="heading-name">
                <strong className="main-name">{portfolio.profile.name}</strong>
              </h1>

              <div className="home-role">
                <Type />
              </div>
              <Button
                className="cv-download-button"
                onClick={downloadCv}
                disabled={cvLoading}
              >
                {cvLoading
                  ? portfolio.cv.generatingLabel
                  : portfolio.cv.buttonLabel}
              </Button>
              {cvError && <p role="alert">{cvError}</p>}
            </Col>

            <Col md={5} className="home-profile-column">
              <img
                src={portfolio.profile.portrait}
                alt={portfolio.profile.portraitAlt}
                className="img-fluid profile-portrait home-profile-portrait"
              />
            </Col>
          </Row>
        </Container>
      </Container>
      <Home2 />

      <Container>
        <Row style={{ paddingTop: "50px", paddingBottom: "80px" }}>
          <Col md={12} className="home-about-social">
            <h1>{portfolio.home.connectionHeading}</h1>
            <p>{portfolio.home.connectionDescription}</p>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href={portfolio.profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                  aria-label={portfolio.navigation.githubAriaLabel}
                >
                  <AiFillGithub aria-hidden="true" />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href={`mailto:${portfolio.profile.email}`}
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                  aria-label={portfolio.profile.email}
                >
                  <AiOutlineMail aria-hidden="true" />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Home;
