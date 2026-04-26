import React from "react";
import { Link } from "react-router-dom";
function Hero() {
  return (
    <div className="container text-muted border-bottom ">
      <div className="row text-center mt-5 mb-5">
        <h1>TradeX Products</h1>
        <h4 className="mt-3 fs-4">Sleek, modern, and intuitive trading platforms</h4>
        <p className="mt-2">
          Check out our{" "}
          <Link to="" style={{ textDecoration: "none" }}>
            investment offerings <i class="fa-solid fa-arrow-right"></i>{" "}
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Hero;
