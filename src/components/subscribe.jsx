import './subscribe.css';
import news from '../assets/newsletter-1.png'

export default function Subscribe() {
        return (
            <div className='subscribe'>
                        <div className="container">
                            <div className="row text-center">
                                <div className="col-sm-12">
                                    <h1 className='mt-5 text-black '>Subscribe to get a free Update
</h1>
<img className='img-fluid' src={news} alt="image" />
<p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incid idunt ut labore et dolore magna aliqua. Ut enim ad minimol.

</p>
<div className="form">
    <input type="email" placeholder='enter your email *' />
    <button className='btn-subscribe'>Subscribe</button>
</div>
                                </div>
                            </div>
                        </div>


            </div>
        )
}