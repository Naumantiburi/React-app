import React from "react";
import Layout from "../components/Layouts/Layout";

const About = () => {
  return (
    <Layout>
      <div className="container my-5">
        <div className="row">
          <div className="col-12 text-center">
            <h1>About Us</h1>
            <p className="lead">
              Welcome to Eatkart, your premier destination for delicious food delivery.
            </p>
          </div>
        </div>
        <div className="row mt-5">
          <div className="col-md-6">
            <h3>Our Story</h3>
            <p>
              Founded with a passion for great food and exceptional service, Eatkart
              brings you the best culinary experiences right to your doorstep.
            </p>
          </div>
          <div className="col-md-6">
            <h3>Our Mission</h3>
            <p>
              To provide high-quality, delicious food with fast and reliable delivery
              service to our valued customers.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default About;
