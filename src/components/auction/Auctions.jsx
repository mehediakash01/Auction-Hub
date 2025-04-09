
import { useState } from 'react';
import Auction from './Auction';
import { FaRegHeart } from "react-icons/fa6";

const Auctions = ({ Auctions }) => {
    const [clickedBtn,setClickedBtn]=useState(null)
  
  
    const handleBid=({Auction})=>{
     
       if(clickedBtn===Auction.id){
        setClickedBtn(null)
       }
       else{
        setClickedBtn(Auction.id)
       }
       
        
    }
  return (
    <div className="flex gap-4">
      <div className="w-[70%] bg-white rounded-md p-4 text-[#0E2954]">
       
        <table className="table w-full">
      
          <thead >
            <tr>
              <th scope="col">Items</th>
              <th scope="col">Current Bid</th>
              <th scope="col">Time Left</th>
              <th scope="col">Bid Now</th>
              <th></th> 
            </tr>
          </thead>
       
          <tbody>
            {Auctions.map((item) => (
              <Auction key={item.id} Auction={item} handleBid={handleBid} 
                clickedBtn={clickedBtn===item.id} />
            ))}
          </tbody>
        </table>
      </div>

      <div className="w-[30%]  bg-white p-6 shadow-md rounded-md text-center space-y-4 h-fit">
        <h1 className="border-b-2 border-[#DCE5F3] text-4xl font-bold flex justify-center items-center pb-4">  <button><FaRegHeart size={40} /> </button> Favorite items</h1>
        <h1 className='text-2xl font-medium'>No Favorite Yet</h1>
        <p className="border-b-2 border-[#DCE5F3] pb-4">
          Click the heart icon on any item to add it to your favorites
        </p>
        <span className='flex justify-between text-2xl'>
          <h1>Total bids Amount: </h1>
          <p>$000</p>
        </span>
      </div>
    </div>
  );
};

export default Auctions;
