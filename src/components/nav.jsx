import logo from "../assets/logo-w.png";

import { IoMenuOutline } from "react-icons/io5";

import './nav.css';
export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg  ">
      <div className="container">
        <a className="navbar-brand" href="#">
          <img className="img-fluid" src={logo} alt="logo" loading="lazy" />
        </a>
   
        <button
  className="navbar-toggler"
  type="button"
  data-bs-toggle="collapse"
  data-bs-target="#navbarSupportedContent"
  aria-controls="navbarSupportedContent"
  aria-expanded="false"
>
  <IoMenuOutline size={28} />
</button>
        
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="#">
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#places">
                places
              </a>
            </li>
              <li className="nav-item">
              <a className="nav-link" href="#reservation">
              reservation
              </a>
            </li>
       <li className="nav-item">
  <a className="btn btn-custom rounded ms-2" href="#reservation">
    booking now
  </a>
</li>
          </ul>
        </div>
         
      </div>
    </nav>
  );
}
