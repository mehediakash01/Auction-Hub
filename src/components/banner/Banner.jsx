import React from 'react';
import '../../index.css';

const Banner = () => {
    return (
        <div>
            <div
            className=' py-32'
 
  style={{

    backgroundImage: `linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.2)),url(https://i.ibb.co.com/tpRmcjXT/image.png)`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',

    

  }}>
  
 <div className='px-20 space-y-2'>
  <h1 className='font-semibold text-5xl text-white'>Bid on Unique Items from <br /> Around the World</h1>
  <p className='text-2xl font-light text-white'>Discover rare collectibles, luxury goods, and vintage <br /> treasures in our curated auctions</p>
  <button className='btn rounded-full border-none'> Explore Auction</button>
 </div>
</div>
            
        </div>
    );
};

export default Banner;