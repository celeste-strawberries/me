import React from "react";
import GitHubCalendar from "react-github-calendar";
import { Row } from "react-bootstrap";
import portfolio from "../../data/portfolio.json";

function Github() {
  return (
    <Row
      style={{
        justifyContent: "center",
        paddingBottom: "10px",
        color: "white",
      }}
    >
      <h1 className="project-heading pb-4" style={{ paddingBottom: "20px" }}>
        <strong className="purple">
          {portfolio.contributions.headingPrefix}
        </strong>{" "}
        {portfolio.contributions.headingSuffix}
      </h1>
      <GitHubCalendar
        username={portfolio.profile.githubUsername}
        blockSize={30}
        blockMargin={10}
        color="#c084f5"
        fontSize={20}
      />
    </Row>
  );
}

export default Github;
