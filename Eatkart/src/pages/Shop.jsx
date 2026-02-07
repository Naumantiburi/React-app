import React from "react";
import Layout from "../components/Layouts/Layout";

const Shop = () => {
  return (
    <Layout>
      <div className="container my-5">
        <div className="row">
          <div className="col-12 text-center">
            <h1>Shop</h1>
            <p className="lead">
              Browse our online store for food delivery and more.
            </p>
          </div>
        </div>
        <div className="row mt-5">
          <div className="col-md-6 mb-4">
            <div className="card">
              <img src="/assets/shop/e-shop.png" className="card-img-top" alt="E-Shop" />
              <div className="card-body">
                <h5 className="card-title">Online Store</h5>
                <p className="card-text">Shop for groceries and food items online.</p>
                <a href="#" className="btn btn-primary">Shop Now</a>
              </div>
            </div>
          </div>
          <div className="col-md-6 mb-4">
            <div className="card">
              <div className="card-body text-center">
                <h5 className="card-title">Download Our App</h5>
                <p className="card-text">Get the Eatkart app for easy ordering.</p>
                <div className="d-flex justify-content-center gap-3">
                  <img src="/assets/shop/appstore.png" alt="App Store" style={{height: '40px'}} />
                  <img src="/assets/shop/googleplay.png" alt="Google Play" style={{height: '40px'}} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Shop;
