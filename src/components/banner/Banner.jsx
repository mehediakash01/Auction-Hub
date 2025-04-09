import React from 'react';
import '../../index.css';

const Banner = () => {
    return (
        <div>
            <div
  className="hero"
  style={{
    backgroundImage: "url(https://i.ibb.co.com/TB72Kqwz/Banner-min.jpg)",
  }}>
  <div className=""></div>
  <div className="hero-content text-neutral-content ">
    <div className="max-w-md">
      <h1 className="mb-5 text-5xl font-bold">Hello there</h1>
      <p className="mb-5">
        Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
        quasi. In deleniti eaque aut repudiandae et a id nisi.
      </p>
      <button className="btn btn-primary">Get Started</button>
    </div>
  </div>
</div>
            
        </div>
    );
};

export default Banner;