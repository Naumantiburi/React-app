import React from "react";
import Layout from "../components/Layouts/Layout";

const Blog = () => {
  return (
    <Layout>
      <div className="container my-5">
        <div className="row">
          <div className="col-12 text-center">
            <h1>Blog</h1>
            <p className="lead">
              Read our latest food stories and tips.
            </p>
          </div>
        </div>
        <div className="row mt-5">
          <div className="col-md-4 mb-4">
            <div className="card">
              <img src="/assets/blog/review-author-1.jpg" className="card-img-top" alt="Blog Post" />
              <div className="card-body">
                <h5 className="card-title">Food Trends 2024</h5>
                <p className="card-text">Discover the latest food trends shaping the industry.</p>
                <a href="#" className="btn btn-primary">Read More</a>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card">
              <img src="/assets/blog/review-author-2.jpg" className="card-img-top" alt="Blog Post" />
              <div className="card-body">
                <h5 className="card-title">Healthy Eating Tips</h5>
                <p className="card-text">Learn how to maintain a balanced diet.</p>
                <a href="#" className="btn btn-primary">Read More</a>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card">
              <img src="/assets/blog/review-author-3.jpg" className="card-img-top" alt="Blog Post" />
              <div className="card-body">
                <h5 className="card-title">Recipe of the Week</h5>
                <p className="card-text">Try our special burger recipe at home.</p>
                <a href="#" className="btn btn-primary">Read More</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Blog;
