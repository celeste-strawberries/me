import React from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { BsGithub } from "react-icons/bs";
import portfolio from "../../data/portfolio.json";

function ProjectCards({
  icon: Icon,
  category,
  title,
  description,
  techStack,
  githubUrl,
}) {
  return (
    <Card className="project-card-view">
      <Card.Body>
        <div className="project-card-visual" aria-hidden="true">
          <Icon className="project-card-icon" />
          <span>{category}</span>
        </div>
        <Card.Title>{title}</Card.Title>
        <Card.Text>{description}</Card.Text>
        <ul
          className="project-tech-stack"
          aria-label={`${title} ${portfolio.projects.technologiesLabel}`}
        >
          {techStack.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
        <Button
          variant="primary"
          href={githubUrl}
          target="_blank"
          rel="noreferrer"
        >
          <BsGithub aria-hidden="true" /> &nbsp;
          {portfolio.projects.githubButtonLabel}
        </Button>
      </Card.Body>
    </Card>
  );
}
export default ProjectCards;
