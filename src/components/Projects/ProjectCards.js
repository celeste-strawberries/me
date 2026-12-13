import React from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { BsGithub } from "react-icons/bs";

function ProjectCards({
  icon: Icon,
  category,
  title,
  description,
  techStack,
  ghLink,
}) {
  return (
    <Card className="project-card-view">
      <Card.Body>
        <div className="project-card-visual" aria-hidden="true">
          <Icon className="project-card-icon" />
          <span>{category}</span>
        </div>
        <Card.Title>{title}</Card.Title>
        <Card.Text>
          {description}
        </Card.Text>
        <ul className="project-tech-stack" aria-label={`${title} technologies`}>
          {techStack.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
        <Button variant="primary" href={ghLink} target="_blank" rel="noreferrer">
          <BsGithub aria-hidden="true" /> &nbsp;View on GitHub
        </Button>
      </Card.Body>
    </Card>
  );
}
export default ProjectCards;
