import "./places.css";
import title from "../assets/title.png";
import tourone from "../assets/tour-1.jpg";
import tourtwo from "../assets/tour-2.jpg";
import tourthree from "../assets/tour-3.jpg";
import { CiClock1 } from "react-icons/ci";
import { CiUser } from "react-icons/ci";
import { RiStarSFill } from "react-icons/ri";
import { FaStarHalfAlt } from "react-icons/fa";


export default function Places() {
  return (
    <div className="places search-content" id='places'>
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
              <h1>Select Offers For Traveling</h1>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit sed do
                eiusmod.
              </p>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-sm-12 col-md-6 col-lg-4">
            <div className="card">
              <img src={tourone} className="img-fluid" alt="..." />
              <div className="card-body">
                <h5 className="card-title">
                  France / <span className="price">$ <sub>1200</sub></span>
                </h5>
                <p className="card-text">
                  Lorem ipsum dolor sit amet, consec adipisicin elit sed do
                  eiusmod tempor .
                </p>
                <div className="card-footer">
                  <div className="times">
                    <CiClock1 size={20} />
                    <span>5 days</span>
                    <CiUser size={20} />
                    <span>
                      20 +
                    </span>
                  </div>
                  <div className="stars">
                        <RiStarSFill size={20} />
                        <RiStarSFill size={20} />
                        <RiStarSFill size={20} />
                        <RiStarSFill size={20} />
                        <FaStarHalfAlt size={16} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-sm-12 col-md-6 col-lg-4">
            <div className="card">
              <img src={tourtwo} className="img-fluid" alt="..." />
              <div className="card-body">
                <h5 className="card-title">
                  Egypt / <span className="price">$ <sub>2000</sub></span>
                </h5>
                <p className="card-text">
                  Lorem ipsum dolor sit amet, consec adipisicin elit sed do
                  eiusmod tempor .
                </p>
                 <div className="card-footer">
                  <div className="times">
                    <CiClock1 size={20} />
                    <span>5 days</span>
                    <CiUser size={20} />
                    <span>
                      20 +
                    </span>
                  </div>
                  <div className="stars">
                        <RiStarSFill size={20} />
                        <RiStarSFill size={20} />
                        <RiStarSFill size={20} />
                        <RiStarSFill size={20} />
                        <FaStarHalfAlt size={16} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-sm-12 col-md-6 col-lg-4">
            <div className="card">
              <img src={tourthree} className="img-fluid" alt="..." />
              <div className="card-body">
                <h5 className="card-title">
                  Turkey <span className="price">$ <sub>1000</sub></span>
                </h5>
                <p className="card-text">
                  Lorem ipsum dolor sit amet, consec adipisicin elit sed do
                  eiusmod tempor .
                </p>
                 <div className="card-footer">
                  <div className="times">
                    <CiClock1 size={20} />
                    <span>5 days</span>
                    <CiUser size={20} />
                    <span>
                      20 +
                    </span>
                  </div>
                  <div className="stars">
                        <RiStarSFill size={20} />
                        <RiStarSFill size={20} />
                        <RiStarSFill size={20} />
                        <RiStarSFill size={20} />
                        <FaStarHalfAlt size={16} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="row">
            <div className="col-sm-12">
                <button className='btn-card-travel'>view all travel</button>
            </div>
        </div>
      </div>
    </div>
  );
}
