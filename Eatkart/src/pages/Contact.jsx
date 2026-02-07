import React from "react";
import Layout from "../components/Layouts/Layout";

const Contact = () => {
  return (
    <Layout>
      <div className="container my-5">
        <div className="row">
          <div className="col-12 text-center">
            <h1>Contact Us</h1>
            <p className="lead">
              Get in touch with us for any inquiries or feedback.
            </p>
          </div>
        </div>
        <div className="row mt-5">
          <div className="col-md-6">
            <h3>Contact Information</h3>
            <p><strong>Address:</strong> 123 Food Street, Flavor City, FC 12345</p>
            <p><strong>Phone:</strong> (123) 456-7890</p>
            <p><strong>Email:</strong> info@eatkart.com</p>
          </div>
          <div className="col-md-6">
            <h3>Send us a Message</h3>
            <form>
              <div className="mb-3">
                <label htmlFor="name" className="form-label">Name</label>
                <input type="text" className="form-control" id="name" />
              </div>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">Email</label>
                <input type="email" className="form-control" id="email" />
              </div>
              <div className="mb-3">
                <label htmlFor="message" className="form-label">Message</label>
                <textarea className="form-control" id="message" rows="4"></textarea>
              </div>
              <button type="submit" className="btn btn-primary">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Contact;
