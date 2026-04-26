import React from "react";
import { Link } from "react-router-dom";
function CreateTicket() {
  return (
    <div className="container">
      <div className="row p-3 mt-5 ">
        <h1 className="fs-2 text-center">
          To create a ticket, select a relevant topic
        </h1>

        <div className="col-4 p-5 mt-5 ">
          <h1 className="fs-5 mb-4">
            <i class="fa-solid fa-circle-plus"></i> Account Opening
          </h1>
          <Link to="" style={{textDecoration:"none", lineHeight:"2.5"}}>Online account Opening</Link> <br />
          <Link to="" style={{textDecoration:"none", lineHeight:"2.5"}}>Offline Account Opening</Link> <br />
          <Link to="" style={{textDecoration:"none", lineHeight:"2.5"}}>Company, Partnership and HUF Account</Link> <br />
          <Link to="" style={{textDecoration:"none", lineHeight:"2.5"}}>Opening</Link> <br />
          <Link to="" style={{textDecoration:"none", lineHeight:"2.5"}}>NRI Account Opening </Link> <br />
          <Link to="" style={{textDecoration:"none", lineHeight:"2.5"}}>Charges at TradeX</Link> <br />
          <Link to="" style={{textDecoration:"none", lineHeight:"2.5"}}>TradeX IDFC FIRST Bank 3-in-1 Account</Link> <br />
          <Link to="" style={{textDecoration:"none", lineHeight:"2.5"}}>Getting Started</Link> <br />
        </div>
        <div className="col-4 p-5 mt-5 ">
          <h1 className="fs-5 mb-4"><i class="fa-solid fa-user"></i> Your TradeX Account</h1>
          <Link to="" style={{textDecoration:"none", lineHeight:"2.5"}}>Login Credentials</Link> <br />
          <Link to="" style={{textDecoration:"none", lineHeight:"2.5"}}>Account modification and Segment Addition</Link> <br />
          <Link to="" style={{textDecoration:"none", lineHeight:"2.5"}}>DP ID and bank details</Link> <br />
          <Link to="" style={{textDecoration:"none", lineHeight:"2.5"}}>Your Profile</Link> <br />
          <Link to="" style={{textDecoration:"none", lineHeight:"2.5"}}>Transfer and conversion of shares </Link> <br />
        </div>
        <div className="col-4 p-5 mt-5 ">
          <h1 className="fs-5 mb-4"><i class="fa-solid fa-chart-column"></i>Your TradeX Account</h1>
          <Link to="" style={{textDecoration:"none", lineHeight:"2.5"}}>Margin/leverage, Product and Order types</Link> <br />
          <Link to="" style={{textDecoration:"none", lineHeight:"2.5"}}>Kite, Web and Mobile</Link> <br />
          <Link to="" style={{textDecoration:"none", lineHeight:"2.5"}}>Trading FAQs</Link> <br />
          <Link to="" style={{textDecoration:"none", lineHeight:"2.5"}}>Corporate Actions </Link> <br />
          <Link to="" style={{textDecoration:"none", lineHeight:"2.5"}}>Sentinel</Link> <br />
          <Link to="" style={{textDecoration:"none", lineHeight:"2.5"}}>Kite API </Link> <br />
          <Link to="" style={{textDecoration:"none", lineHeight:"2.5"}}>Pi and other Platform</Link> <br />
          <Link to="" style={{textDecoration:"none", lineHeight:"2.5"}}>Stockreports+</Link> <br />
          <Link to="" style={{textDecoration:"none", lineHeight:"2.5"}}>GTT</Link> <br />
        </div>
      </div>
    </div>
  );
}

export default CreateTicket;
