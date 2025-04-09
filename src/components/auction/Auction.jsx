import React from 'react';
import { CiHeart } from "react-icons/ci";

const Auction = ({ Auction }) => {
  return (
    <tr>
      <td>
        <div className="flex items-center gap-3">
          <div className="avatar">
            <div className="mask mask-squircle h-12 w-12">
              <img
                src={Auction.image} 
                alt="Avatar"
              />
            </div>
          </div>
          <div>
            <div className="font-bold">{Auction.title}</div>
           
          </div>
        </div>
      </td>
      
      <td>${Auction.currentBidPrice}</td>
      <td>{Auction.timeLeft}</td>
    
      <th>
        <button><CiHeart size={40} /></button>
      </th>
    </tr>
  );
};

export default Auction;
