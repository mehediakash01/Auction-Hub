import React from 'react';

const Footer = () => {
    return (
        <div>
            <footer className="footer footer-horizontal footer-center  p-10">
  <aside>
  <div >
      
      <a className="btn btn-ghost text-xl text-[#003EA4]">
      <span>Auction<span className="text-[#FFD337] font-bold">Gallery</span></span>
      </a>
      </div>
   <span>Bid. Win. Own.</span>
   <nav>
   <ul className="menu menu-horizontal px-1">
          <li><a>Home </a></li>
          <li><a>Auctions</a></li>
          <li><a>Categories</a></li>
      
          <li><a>How to work</a></li>
        </ul>
   </nav>
    <p> © {new Date().getFullYear()} AuctionHub. All right reserved</p>
  </aside>
  
</footer>
        </div>
    );
};

export default Footer;