import "./footer.css";
// brands icons
import { FaAngleDoubleUp } from "react-icons/fa";

import { CiFacebook, CiInstagram, CiYoutube, CiLinkedin } from "react-icons/ci";
import { FaXTwitter } from "react-icons/fa6";
// images
import galleryone from "../assets/gallery-1.jpg";
import gallerytwo from "../assets/gallery-2.jpg";
import gallerythree from "../assets/gallery-3.jpg";
import gallleryfour from "../assets/gallery-4.jpg";
import galleryfive from "../assets/gallery-5.jpg";


export default function Footer() {
   
  const goUp = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};
  return (
    <div className="footer">
      <div className="container">
        <div className="btn-up">
            <FaAngleDoubleUp className="up"  onClick={()=>{
                goUp()
            }}/>
        </div>
        <div className="row pt-5">
          <div className="col-sm-12 col-md-6 col-lg-3">
            <div className="about-us">
              <h5> ABOUT US</h5>
              <p>
                But I must explain to you how at mistakidea of denouncing
                pleasure and praisi pain was born and I will.
              </p>
              <ul className="links">
                <li>
                  <CiFacebook />
                </li>
                <li>
                  <FaXTwitter />
                </li>
                <li>
                  <CiInstagram />
                </li>
                <li>
                  <CiLinkedin />
                </li>
                <li>
                  <CiLinkedin />
                </li>
                <li>
                  <CiYoutube />
                </li>
              </ul>
            </div>
          </div>
          <div className="col-sm-12 col-md-6 col-lg-3">
            <div className="info">
              <h5>Information</h5>
              <ul>
                <li>About Company</li>
                <li>Our Services</li>
                <li>Our Feature</li>
                <li>Latest News</li>
                <li>Cleaning Tips</li>
              </ul>
            </div>
          </div>
          <div className="col-sm-12 col-md-6 col-lg-3">
            <div className="services">
              <h5>Services</h5>
              <ul>
                <li>Dry Clean Your Winter Coat</li>
                <li>Dry Clean</li>
                <li>Ironing Services</li>
                <li>Laundry</li>
                <li>Wash & Fold</li>
              </ul>
            </div>
          </div>
          <div className="col-sm-12 col-md-6 col-lg-3">
            <div className="news-now">
              <h5>Newsletter Now</h5>
              <div className="news-img-container">
                <img src={galleryone} alt="image" className="img-fluid" />
                <img src={gallerytwo} alt="image" className="img-fluid" />
                <img src={galleryfive} alt="image" className="img-fluid" />
                <img src={gallerythree} alt="image" className="img-fluid" />
                <img src={gallleryfour} alt="image" className="img-fluid" />
                <img src={galleryone} alt="image" className="img-fluid" />
              </div>
            </div>
          </div>
        </div>
        <div className="row">
            <div className="designed">
                <p> &copy; <span> {new Date().getFullYear()} </span>all rights reserved</p>
                <p>designed by <span>Mahmoud Ahmed  </span></p>
            </div>
        </div>
      </div>
    </div>
  );
}
