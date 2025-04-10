
import { FaRegHeart } from "react-icons/fa6";
import { FcLike } from "react-icons/fc";
import { ToastContainer, toast } from 'react-toastify';

const Auction = ({ Auction,handleBid,isButtonClicked}) => {
   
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
        <button  onClick={()=>handleBid({Auction,toast})} 
          disabled={isButtonClicked}
          
          className={` ${isButtonClicked ? 'cursor-not-allowed ' : ''}`}
       >

            {
               isButtonClicked ?<FcLike size={40} /> : <FaRegHeart size={40} /> 
            }
      
            </button>
           
      </th>
    </tr>
  );
};

export default Auction;
