import React from "react";
import Typewriter from "typewriter-effect";

function Type() {
  return (
    <Typewriter
      options={{
        strings: [
          "AI Engineering Student",
          "Aspiring AI Engineer",
          "Applied AI Systems",
          "Local Language Models",
          "Computer Vision",
        ],
        autoStart: true,
        loop: true,
        deleteSpeed: 50,
      }}
    />
  );
}

export default Type;
