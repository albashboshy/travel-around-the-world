import "./search.css";
import title from "../assets/title.png";
import shapeone from "../assets/shape-1.png";
import shapetwo from "../assets/shape-2.png";
import shapethree from "../assets/shape-3.png";
import shapefour from "../assets/shape-4.png";
import { IoSearchOutline } from "react-icons/io5";

export default function Search() {
  return (
    <div className="search pb-5" id='reservation'>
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
        <div className="row mt-2 mb-2">
          <div className="col-sm-12 col-md-6 col-lg-3 ">
            <div className="tour d-flex align-items-center  gap-2">
              <p>Bus Tour</p>
              <img
                className="img-fluid"
                src={shapeone}
                alt="bus tour"
                loading="lazy"
              />
            </div>
          </div>
          <div className="col-sm-12 col-md-6 col-lg-3">
            <div className="tour d-flex align-items-center gap-2">
              <p>Food Tour</p>
              <img
                className="img-fluid"
                src={shapetwo}
                alt="food tour"
                loading="lazy"
              />
            </div>
          </div>
          <div className="col-sm-12 col-md-6 col-lg-3 ">
            <div className="tour d-flex align-items-center gap-2 ">
              <p>Summer Tour</p>
              <img
                className="img-fluid"
                src={shapethree}
                alt="summer tour"
                loading="lazy"
              />
            </div>
          </div>
          <div className="col-sm-12 col-md-6 col-lg-3 ">
            <div className="tour d-flex align-items-center gap-2">
              <p>Ship Tour</p>
              <img
                className="img-fluid"
                src={shapefour}
                alt="ship tour"
                loading="lazy"
              />
            </div>
          </div>
        </div>
        <div className="row">
          <div className="options">
            <select className="form" aria-label="Country" defaultValue=''>
              <option value='' disabled> Select Country </option>
              <option value="1">Egypt</option>
              <option value="2">Uk</option>
              <option value="3">Turkey</option>
            </select>
            <select className="form" aria-label="Duration" defaultValue=''>
              <option value='' disabled> Duration </option>
              <option value="1">Summer </option>
              <option value="2">Winter</option>
              <option value="3">Spring</option>
              <option value="3">Fall</option>
              <option value="3">Autumn</option>
            </select>
            <select className="form" aria-label="Date" defaultValue=''>
              <option value='' disabled> Select Date </option>
              <option value="1">1-aug-2026</option>
              <option value="2">2-sep-2026</option>
              <option value="3">3-oct-2026</option>
              <option value="3">4-nov-2026</option>
              <option value="3">5-dec-2026</option>
              <option value="3">6-jan-2027</option>
            </select>
            <select className="form" aria-label="Price" defaultValue=''>
              <option value='' disabled> Price </option>
              <option value="1">1000$</option>
              <option value="2">2000$</option>
              <option value="3">3000$</option>
              <option value="3">4000$</option>
            </select>
            <select className="form" aria-label="Max-price" defaultValue=''>
              <option value= '' disabled> Max-price </option>
              <option value="1">4000$</option>
              <option value="2">5000$</option>
              <option value="3">6000$</option>
              <option value="3">7000$</option>
            </select>
            <div className="s-btn"> <input type="submit" value="search"  /> <IoSearchOutline size={25} /> </div>
          </div>
        </div>
      </div>
    </div>
  );
}
