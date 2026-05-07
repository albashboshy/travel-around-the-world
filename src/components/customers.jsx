import "./customers.css";

export default function Customers() {
  return (
    <div className="customers pt-5">
      <div className="container text-center">
        <div className="row">
          <div className="col-sm-12">
            <h2>20 % off</h2>
          <h2>
            Special Tour in Janyary,In Venic With <span>60 +</span> Customers 0
          </h2>
          </div>
        </div>
        <div className="row ">
            <div className="col-sm-12">
                <div className="counters">
                    <div className="counter">
                        <p>0</p>
                        <p>___</p>
                        <p> days</p>
                    </div>
                    <div className="counter">
                        <p>0</p>
                        <p>___</p>
                        <p>hours</p>
                    </div>
                    <div className="counter">
                        <p>00</p>
                        <p>___</p>
                        <p>minutes</p>
                    </div>
                    <div className="counter">
                        <p>00</p>
                        <p>___</p>
                        <p>secondes</p>
                    </div>
                </div>
            </div>
            <button className="book-this-tour">book this tour</button>
        </div>
      </div>
    </div>
  );
}
