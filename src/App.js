import React, { useState, useEffect } from "react";
import Preloader from "../src/components/Pre";
import Navbar from "./components/Navbar";
import Home from "./components/Home/Home";
import About from "./components/About/About";
import Projects from "./components/Projects/Projects";
import Footer from "./components/Footer";
import {
  HashRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import "./style.css";
import "bootstrap/dist/css/bootstrap.min.css";
import portfolio from "./data/portfolio.json";

function App() {
  const [load, upadateLoad] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      upadateLoad(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.title = portfolio.site.title;
    document.documentElement.lang = portfolio.site.language;
    const previewImage = new URL(
      portfolio.site.previewImage,
      document.baseURI
    ).href;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) {
      themeColor.setAttribute("content", portfolio.site.themeColor);
    }

    const metadata = [
      ['meta[name="description"]', portfolio.site.description],
      ['meta[itemprop="name"]', portfolio.site.title],
      ['meta[itemprop="description"]', portfolio.site.description],
      ['meta[itemprop="image"]', previewImage],
      ['meta[property="og:url"]', portfolio.site.url],
      ['meta[property="og:type"]', portfolio.site.openGraphType],
      ['meta[property="og:title"]', portfolio.site.title],
      ['meta[property="og:description"]', portfolio.site.description],
      ['meta[property="og:image"]', previewImage],
      ['meta[name="twitter:card"]', portfolio.site.twitterCard],
      ['meta[name="twitter:title"]', portfolio.site.title],
      ['meta[name="twitter:description"]', portfolio.site.description],
      ['meta[name="twitter:image"]', previewImage],
    ];

    metadata.forEach(([selector, content]) => {
      const element = document.querySelector(selector);
      if (element) {
        element.setAttribute("content", content);
      }
    });

    const manifestLink = document.querySelector('link[rel="manifest"]');
    if (manifestLink) {
      const manifest = {
        short_name: portfolio.profile.initials,
        name: portfolio.site.title,
        icons: [{ src: previewImage, type: "image/png" }],
        start_url: portfolio.site.url,
        display: portfolio.site.manifestDisplay,
        theme_color: portfolio.site.themeColor,
        background_color: portfolio.site.backgroundColor,
      };
      const manifestUrl = URL.createObjectURL(
        new Blob([JSON.stringify(manifest)], {
          type: "application/manifest+json",
        })
      );
      manifestLink.href = manifestUrl;
      return () => URL.revokeObjectURL(manifestUrl);
    }
  }, []);

  return (
    <Router>
      <Preloader load={load} />
      <div className="App" id={load ? "no-scroll" : "scroll"}>
        <Navbar />
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/project" element={<Projects />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
