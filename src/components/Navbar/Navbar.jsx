import React from 'react';

const Navbar = () => {
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm  ">
  <div className='flex justify-between w-11/12 mx-auto'>
      <div >
      
      <a className="btn btn-ghost text-xl text-[#003EA4]">
      <span>Auction<span className="text-[#FFD337] font-bold">Gallery</span></span>
      </a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li><a>Home </a></li>
          <li><a>Auctions</a></li>
          <li><a>Categories</a></li>
      
          <li><a>How to work</a></li>
        </ul>
      </div>
      
        <div className="avatar">
        <button className="btn btn-ghost btn-circle rounded-full bg-gray-200">
          <div className="indicator">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /> </svg>
             <span class="indicator-item badge badge-xs badge-secondary">12</span>
          </div>
        </button>
      
      <div className="w-10 h-10 rounded-full ml-2">
        <img src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
      </div>
      </div>
  </div>


</div>
        </div>
    );
};

export default Navbar;