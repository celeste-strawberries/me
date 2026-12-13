import React, { useState } from "react";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import { Link } from "react-router-dom";
import {
  AiFillGithub,
  AiOutlineHome,
  AiOutlineFundProjectionScreen,
  AiOutlineUser,
} from "react-icons/ai";
import portfolio from "../data/portfolio.json";

const navigationIcons = {
  home: AiOutlineHome,
  about: AiOutlineUser,
  projects: AiOutlineFundProjectionScreen,
};

function NavBar() {
  const [expand, updateExpanded] = useState(false);
  const [navColour, updateNavbar] = useState(false);

  function scrollHandler() {
    if (window.scrollY >= 20) {
      updateNavbar(true);
    } else {
      updateNavbar(false);
    }
  }

  window.addEventListener("scroll", scrollHandler);

  return (
    <Navbar
      expanded={expand}
      fixed="top"
      expand="md"
      className={navColour ? "sticky" : "navbar"}
    >
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex">
          {portfolio.profile.name}
        </Navbar.Brand>
        <Navbar.Toggle
          aria-controls="responsive-navbar-nav"
          aria-label={portfolio.navigation.toggleLabel}
          onClick={() => {
            updateExpanded(expand ? false : "expanded");
          }}
        >
          <span></span>
          <span></span>
          <span></span>
        </Navbar.Toggle>
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="ms-auto" defaultActiveKey="#home">
            {portfolio.navigation.items.map((item) => {
              const Icon = navigationIcons[item.icon];
              return (
                <Nav.Item key={item.path}>
                  <Nav.Link
                    as={Link}
                    to={item.path}
                    onClick={() => updateExpanded(false)}
                  >
                    <Icon aria-hidden="true" style={{ marginBottom: "2px" }} />{" "}
                    {item.label}
                  </Nav.Link>
                </Nav.Item>
              );
            })}

            <Nav.Item className="github-nav-item">
              <Button
                href={portfolio.profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="github-nav-link"
                aria-label={portfolio.navigation.githubAriaLabel}
              >
                <AiFillGithub aria-hidden="true" />{" "}
                {portfolio.navigation.githubLabel}
              </Button>
            </Nav.Item>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
