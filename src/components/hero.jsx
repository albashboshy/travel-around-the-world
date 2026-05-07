import './hero.css';
import Navbar from './nav';
export default function Hero() {
  return (
    <div className="hero">
      <Navbar />
      <div className="container">
        <div className="row text-center">
          <div className="col-sm-12 hero-content">
            <h2>travell</h2>
            <h1>Different World</h1>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <a href="#reservation"><button className='btn-travel'>book travel</button></a>
          </div>
        </div>
      </div>
    </div>
  );
}
