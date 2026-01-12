import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi everyone! I’m <span className="purple">Vimmi Cherusserykkaran</span>{" "}
            from Mumbai, India.
            <br />
            I’m currently in Canada, working as a{" "}
            <span className="purple"> Supervisor </span> 
            at Healthy Planet Store, while pursuing certifications in 
            <span className="purple"> Cloud Computing </span>  and <span className="purple"> Project Management </span> 
            in Toronto.{" "}
 
            <br />I hold a 
            <span className="purple"> Master’s in Computer Science</span> and a <span className="purple">Bachelor’s in Computer Science </span>
            and alongside my current role, I’m actively exploring opportunities in the tech industry to grow professionally and apply my skills in real-world projects.
            <br />
            <br />
           Outside of work, I enjoy 
           <span className="purple"> traveling, discovering new places, </span>  and 
           <span className="purple"> experimenting with cooking </span>,
            always looking for ways to stay creative and motivated. 
          </p>

        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
