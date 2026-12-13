import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  AiFillGithub,
  AiOutlineMail,
} from "react-icons/ai";
import portfolio from "../data/portfolio.json";

function Footer() {
  const year = new Date().getFullYear();
  return (
    <Container fluid className="footer">
      <Row>
        <Col md="4" className="footer-copywright">
          <h3>
            {portfolio.footer.credit} {portfolio.profile.name}
          </h3>
        </Col>
        <Col md="4" className="footer-copywright">
          <h3>
            {portfolio.footer.copyrightLabel} {portfolio.footer.copyrightSymbol}{" "}
            {year} {portfolio.profile.initials}
          </h3>
        </Col>
        <Col md="4" className="footer-body">
          <ul className="footer-icons" aria-label={portfolio.footer.socialLabel}>
            <li className="social-icons">
              <a
                href={portfolio.profile.githubUrl}
                style={{ color: "white" }}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={portfolio.navigation.githubAriaLabel}
              >
                <AiFillGithub aria-hidden="true" />
              </a>
            </li>
            <li className="social-icons">
              <a
                href={`mailto:${portfolio.profile.email}`}
                style={{ color: "white" }}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={portfolio.profile.email}
              >
                <AiOutlineMail aria-hidden="true" />
              </a>
            </li>
          </ul>
        </Col>
      </Row>
    </Container>
  );
}

export default Footer;
