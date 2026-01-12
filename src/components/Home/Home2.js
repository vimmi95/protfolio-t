import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.jpeg";
import Tilt from "react-parallax-tilt";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I’m a backend-focused Full-Stack Developer with over 4 years 
              of experience turning complex requirements into secure, scalable web applications. 
              Over the years, I’ve worked across a wide range of projects and discovered a strong 
              passion for building reliable backend systems that integrate seamlessly with modern
              frontend experiences.
              <br />
              <br />
              I primarily work with
              <i>
                <b className="purple">
                  {" "}
                  PHP (Laravel, Core PHP) and JavaScript{" "}
                </b>
              </i>
              — and I’m comfortable building both backend services and frontend interfaces using
              <i>
                <b className="purple">
                  {" "}
                  React.js and Next.js.{" "}
                </b>
              </i>
              I enjoy designing and consuming
                <i>
                <b className="purple">
                  {" "}
                   REST APIs
                </b>
              </i>, working with
              <i>
                <b className="purple">
                  {" "}
                    headless CMS setups
                </b>
              </i>, and ensuring smooth data flow between systems.
              <br />
              <br />
              I’m particularly interested in
              <i>
                <b className="purple">
                  {" "}
                  API development, cloud-based systems, and performance optimization  {" "}
                </b>
              </i>
              and I enjoy using 
               <i>
                <b className="purple">
                  {" "}
                  AWS and modern DevOps tools
                </b>
              </i> to deliver reliable, production-ready applications.
              <br />
              <br />
              </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid circle-image" alt="avatar" />  
            </Tilt>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
