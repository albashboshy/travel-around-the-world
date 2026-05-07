import "./news.css";
import title from "../assets/title.png";
// swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from 'swiper/modules';
import "swiper/css";
import "swiper/css/navigation";
//  photos
import postone from "../assets/post-1.jpg";
import posttwo from "../assets/post-3.jpg";
export default function News() {
  return (
    <div className="news">
      <div className="container">
        <div className="row pt-5 pb-5">
          <div className="col-sm-12 pt-5 pb-5">
            <div className="search-content text-center align-items-center">
              <img
                className="img-fluid"
                src={title}
                alt="image"
                loading="lazy"
              />
              <h1>Our Lastest News</h1>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit sed do
                eiusmod.
              </p>
            </div>
          </div>
        </div>
        <div className="row pt-5 pb-5">
          <Swiper spaceBetween={20} modules={[Autoplay, Navigation]}
           loop={true}
  autoplay={{
    delay: 2500,
  }}
navigation={true}
           breakpoints={{
    540: {
      slidesPerView: 1,
    },

    768: {
      slidesPerView: 2,
    },

    992: {
      slidesPerView: 3,
    },
  }}>
            <SwiperSlide>
              <div className="card">
                <img src={postone} className="img-fluid" alt="image" />

                <div className="card-body">
                  <p>Admin name / 10 March 2026</p>
                  <h5 className="card-title">lorem ipsum sit ame co</h5>

                  <p className="card-text">
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                    Unde suscipit illo ducimus quia architecto blanditiis beatae
                    magnam explicabo sequi natus, eos nesciunt facilis ullam
                    ipsam omnis. Esse consequatur amet sint!
                  </p>
                  <a href="#"> READ MORE</a>
                </div>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="card">
                <img src={posttwo} className="img-fluid" alt="" />

                <div className="card-body">
                  <p>Admin name / 10 March 2026</p>
                  <h5 className="card-title">lorem ipsum sit ame co</h5>

                  <p className="card-text">
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                    Unde suscipit illo ducimus quia architecto blanditiis beatae
                    magnam explicabo sequi natus, eos nesciunt facilis ullam
                    ipsam omnis. Esse consequatur amet sint!
                  </p>
                  <a href="#"> READ MORE</a>
                </div>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="card">
                <img src={postone} className="img-fluid" alt="" />

                <div className="card-body">
                  <p>Admin name / 10 March 2026</p>
                  <h5 className="card-title">lorem ipsum sit ame co</h5>

                  <p className="card-text">
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                    Unde suscipit illo ducimus quia architecto blanditiis beatae
                    magnam explicabo sequi natus, eos nesciunt facilis ullam
                    ipsam omnis. Esse consequatur amet sint!
                  </p>
                  <a href="#"> READ MORE</a>
                </div>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="card">
                <img src={posttwo} className="img-fluid" alt="" />

                <div className="card-body">
                  <p>Admin name / 10 March 2026</p>
                  <h5 className="card-title">lorem ipsum sit ame co</h5>

                  <p className="card-text">
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                    Unde suscipit illo ducimus quia architecto blanditiis beatae
                    magnam explicabo sequi natus, eos nesciunt facilis ullam
                    ipsam omnis. Esse consequatur amet sint!
                  </p>
                  <a href="#"> READ MORE</a>
                </div>
              </div>
            </SwiperSlide>
            
            <SwiperSlide>
              <div className="card">
                <img src={postone} className="img-fluid" alt="" />

                <div className="card-body">
                  <p>Admin name / 10 March 2026</p>
                  <h5 className="card-title">lorem ipsum sit ame co</h5>

                  <p className="card-text">
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                    Unde suscipit illo ducimus quia architecto blanditiis beatae
                    magnam explicabo sequi natus, eos nesciunt facilis ullam
                    ipsam omnis. Esse consequatur amet sint!
                  </p>
                  <a href="#"> READ MORE</a>
                </div>
              </div>
            </SwiperSlide>
              <SwiperSlide>
              <div className="card">
                <img src={posttwo} className="img-fluid" alt="" />

                <div className="card-body">
                  <p>Admin name / 10 March 2026</p>
                  <h5 className="card-title">lorem ipsum sit ame co</h5>

                  <p className="card-text">
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                    Unde suscipit illo ducimus quia architecto blanditiis beatae
                    magnam explicabo sequi natus, eos nesciunt facilis ullam
                    ipsam omnis. Esse consequatur amet sint!
                  </p>
                  <a href="#"> READ MORE</a>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </div>
  );
}
