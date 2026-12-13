import React from "react";
import Card from "react-bootstrap/Card";
import portfolio from "../../data/portfolio.json";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          {portfolio.about.biography.map((paragraph) => (
            <p key={paragraph} style={{ textAlign: "justify" }}>
              {paragraph}
            </p>
          ))}
          <p>
            {portfolio.about.languagesLabel}:{" "}
            {portfolio.profile.languages
              .map((language) => `${language.name} (${language.level})`)
              .join(" · ")}
          </p>
          <p className="about-contact">
            <a
              href={`mailto:${portfolio.profile.email}`}
              aria-label={portfolio.about.contactLabel}
            >
              {portfolio.profile.email}
            </a>
          </p>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
