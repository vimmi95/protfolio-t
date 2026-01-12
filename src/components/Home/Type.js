import React from "react";
import Typewriter from "typewriter-effect";

function Type() {
  return (
    <Typewriter
      options={{
        strings: [
          "Software Developer",
          "AWS-Powered Web Application Developer",
          "REST API & Headless CMS Specialist",
          "Experienced in OAuth/JWT Authentication",
          "Performance-Driven Backend Engineer"
        ],
        autoStart: true,
        loop: true,
        deleteSpeed: 40,
      }}
    />
  );
}

export default Type;
