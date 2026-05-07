import "./destination.css";
import title from "../assets/title.png";

export default function Destination() {
  return (
    <div className="destination">
      <div className="container">
        <div className="row">
          <div className="col-sm-12 pt-5 pb-5">
            <div className="search-content text-center align-items-center">
              <img
                className="img-fluid"
                src={title}
                alt="image"
                loading="lazy"
              />
              <h1>Travelling Destinations</h1>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit sed do
                eiusmod.
              </p>
            </div>
          </div>
        </div>
        <div className="row pt-5 pb-5">
            <div className="col-sm-12 col-md-6 col-lg-3">
                <div className="card">
  <div className="inner">
    <div className="front one"  > 
        <div className="front-text">
            <p className="city">sydney</p>
            <p className="village">harbour</p>
            <p className="price">$ 150 </p>
        </div>
    </div>
    <div className="back two"  > 
        <div className="back-text">
            <p className="city">sydney harbour</p>
            
            <p className="price">$ 150 </p>
            <p className="txt">there are many variations of passages of lorem ipsum available</p>
        </div>
    </div>
  </div>
</div>
            </div>
            {/* second */}
             <div className="col-sm-12 col-md-6 col-lg-3">
                <div className="card">
  <div className="inner">
    <div className="front three"  > 
        <div className="front-text">
            <p className="city">turkey</p>
            <p className="village">harbour</p>
            <p className="price">$ 250 </p>
        </div>
    </div>
    <div className="back four"  > 
        <div className="back-text">
            <p className="city">turkey harbour</p>
            
            <p className="price">$ 350 </p>
            <p className="txt">there are many variations of passages of lorem ipsum available</p>
        </div>
    </div>
  </div>
</div>
            </div>
            {/* second */}
            {/* third part */}
             <div className="col-sm-12 col-md-6 col-lg-3">
                <div className="card">
  <div className="inner">
    <div className="front five"  > 
        <div className="front-text">
            <p className="city">egypt</p>
            <p className="village">hurghaba</p>
            <p className="price">$ 250 </p>
        </div>
    </div>
    <div className="back six"  > 
        <div className="back-text">
            <p className="city">egypt sharm ElShaikh</p>
            
            <p className="price">$ 450 </p>
            <p className="txt">there are many variations of passages of lorem ipsum available</p>
        </div>
    </div>
  </div>
</div>
            </div>
            {/* third part */}
            {/* fourth part */}
             <div className="col-sm-12 col-md-6 col-lg-3">
                <div className="card">
  <div className="inner">
    <div className="front five"  > 
        <div className="front-text">
            <p className="city">turkey</p>
            <p className="village">istanbul</p>
            <p className="price">$ 250 </p>
        </div>
    </div>
    <div className="back six"  > 
        <div className="back-text">
            <p className="city">turkey istanbul</p>
            
            <p className="price">$ 550 </p>
            <p className="txt">there are many variations of passages of lorem ipsum available</p>
        </div>
    </div>
  </div>
</div>
            </div>
            {/* end ourth */}
        </div>
      </div>
    </div>
  );
}
