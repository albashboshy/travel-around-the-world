import "./testmonial.css";
import clientone from "../assets/clint-12.png";
import clienttwo from "../assets/clint-9.png";
import clientthree from "../assets/clint-10.png";
import { RiStarSFill } from "react-icons/ri";
import { FaStarHalfAlt } from "react-icons/fa";


export default function Testmonial() {
  return (
    <div className="testmonial">
      <div className="container">
        <div className="row ">
          <div className="col-sm-12">
            <div className="img-container">
              <img
                className="img-fluid"
                src={clientone}
                alt="image"
                loading="lazy"
              />
              <img
                className="img-fluid"
                src={clienttwo}
                alt="image"
                loading="lazy"
              />
              <img
                className="img-fluid"
                src={clientthree}
                alt="image"
                loading="lazy"
              />
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-sm-12">
            <div className="testmonial-card">
              <h5>carolina montoya</h5>
              <div className="stars">
                <RiStarSFill size={20} />
                <RiStarSFill size={20} />
                <RiStarSFill size={20} />
                <RiStarSFill size={20} />
                <FaStarHalfAlt size={16} />
              </div>
              <p>
                Np ipsum dolor sit amet consectetur adipisicing elit sed do
                eiusmod tempor incididunt ut labore et dolore Lorem ipsum dolor
                sit amet, consectetur adipisicing elit, sed do eiusmod tempor
                incididunt ut labore et dolore magna aliqua.
              </p>
            </div>
          </div>
        </div>
      
      </div>
    </div>
  );
}
