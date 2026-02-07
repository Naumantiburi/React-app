import React from "react";
import Layout from "../components/Layouts/Layout";

const Menu = () => {
  return (
    <Layout>
      <div className="container my-5">
        <div className="row">
          <div className="col-12 text-center">
            <h1>Our Menu</h1>
            <p className="lead">
              Discover our delicious selection of burgers and more.
            </p>
          </div>
        </div>
        <div className="row mt-5">
          <div className="col-md-4 mb-4">
            <div className="card">
              <img src="/assets/menu/burger-11.jpg" className="card-img-top" alt="Burger" />
              <div className="card-body">
                <h5 className="card-title">Classic Burger</h5>
                <p className="card-text">Juicy beef patty with fresh vegetables.</p>
                <p className="card-text"><strong>$8.99</strong></p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card">
              <img src="/assets/menu/burger-12.jpg" className="card-img-top" alt="Burger" />
              <div className="card-body">
                <h5 className="card-title">Cheese Burger</h5>
                <p className="card-text">Classic burger with melted cheese.</p>
                <p className="card-text"><strong>$9.99</strong></p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card">
              <img src="/assets/menu/burger-13.jpg" className="card-img-top" alt="Burger" />
              <div className="card-body">
                <h5 className="card-title">Bacon Burger</h5>
                <p className="card-text">Burger topped with crispy bacon.</p>
                <p className="card-text"><strong>$10.99</strong></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Menu;
