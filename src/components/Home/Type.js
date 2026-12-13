import React from "react";
import Typewriter from "typewriter-effect";
import portfolio from "../../data/portfolio.json";

function Type() {
  return (
    <Typewriter
      options={{
        strings: portfolio.profile.roleStrings,
        autoStart: true,
        loop: true,
        deleteSpeed: 50,
      }}
    />
  );
}

export default Type;
