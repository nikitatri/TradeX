import React from 'react'
function RightSection({
   
  productName,
  productDescription,
  learnMore,
   imageUrl,
}) {
    return ( 
        <div className="container mt-5">
      <div className="row">
        <div className="col-6 p-5 mt-5 text-muted">
            <h1 className="mb-4 fs-3 ">{productName}</h1>
          <p>{productDescription}</p>
          <div>
            <a href={learnMore}>
              Learn More <i class="fa-solid fa-arrow-right"></i>
            </a>
          </div>
          
        </div>
        <div className="col-6">
            <img src={imageUrl} />
        </div>
      </div>
    </div>
     );
}

export default RightSection;