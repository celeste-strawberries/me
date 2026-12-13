import React from "react";
import Card from "react-bootstrap/Card";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Ahmed Ridha Lazhari is a third-year engineering student in{" "}
            <span className="purple">Artificial Intelligence</span> at{" "}
            <span className="purple">ESPRIT</span> in Tunisia (class 3AI5).
            <br />
            Applied AI focus: local language-model integration, computer
            vision, and practical software systems.
            <br />
            <br />
            Languages: <span className="purple">English (B2)</span> and{" "}
            <span className="purple">French (B2)</span>.
          </p>
          <p className="about-contact">
            <a href="mailto:ahmedridha.lazhari@esprit.tn">
              ahmedridha.lazhari@esprit.tn
            </a>
          </p>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
