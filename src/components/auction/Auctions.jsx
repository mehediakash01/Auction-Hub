import { useState } from 'react';
import Auction from './Auction';
import { FaRegHeart } from "react-icons/fa6";
import {  Bounce } from 'react-toastify';
import { toast,ToastContainer } from 'react-toastify';

const Auctions = ({ Auctions }) => {
    const [favorite, setFavorite] = useState([]);
    const [clickedBtn, setClickedBtn] = useState([]);
    const [bids, setBids] = useState(0);
    const [clickedCross, setClickedCross] = useState(false);

  
  
    const handleBid = ({ Auction,toast }) => {
        const newFav = [...favorite, Auction];
        setFavorite(newFav);
        setClickedBtn(prev => [...prev, Auction.id]); 
      
     const sum = newFav.reduce((prev,current)=>{
        return prev+current.currentBidPrice;
     } ,0)
 setBids(sum)


 toast.success('you have added a  favorite item', {
    position: "top-right",
    autoClose: 3000,
    hideProgressBar: false,
    closeOnClick: false,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "light",
    transition: Bounce,
    });
  
       
    };
    const handleRemoveFav=(id)=>{
        const remainingFavortie = favorite.filter(bid=>bid.id!==id);
     
    setFavorite(remainingFavortie)
    setClickedCross(!clickedCross)
    console.log(clickedCross);
    toast.error('you have remove an item from favorite', {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
        });
        setClickedBtn(prev => prev.filter(btnId => btnId !== id));
         
     const sum = remainingFavortie.reduce((prev,current)=>{
        return prev+current.currentBidPrice;
     } ,0)
 setBids(sum)


    }


    

    return (

   


        <div className="flex gap-4">
<div>
    
    <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick={false}
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
            transition={Bounce}
            />
    
</div>



            <div className="w-[70%] bg-white rounded-md p-4 text-[#0E2954] h-fit">
                <table className="table w-full">
                    <thead>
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
                            <Auction 
                                key={item.id} 
                                Auction={item} 
                                handleBid={handleBid} 
                                isButtonClicked={clickedBtn.includes(item.id)} 
                               
                            />
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="w-[30%] bg-white p-6 shadow-md rounded-md text-center space-y-4 h-fit">
                <h1 className="border-b-2 border-[#DCE5F3] text-4xl font-bold flex justify-center items-center pb-4">
                    <button><FaRegHeart size={40} /> </button> Favorite items
                </h1>

                {favorite.length === 0 ? (
                    <div>
                        <h1 className='text-2xl font-medium'>No Favorite Yet</h1>
                        <p className="border-b-2 border-[#DCE5F3] pb-4">
                          Click the heart icon on any item to add it to your favorites
                        </p>
                    </div> 
                ) : (
                    favorite.map((product) => (
                        <div key={product.id} className="card bg-base-100 shadow-sm">
                            <div className="card-body">
                            <div>
                                <div className='flex gap-2 justify-between'>  
                                <img className='w-14 h-14' src={product.image} alt="" />
                                <h1 className=''> 
                                         {product.title}  
                                      </h1>
                                      <button onClick={()=>handleRemoveFav(product.id)} className="btn btn-square btn-sm">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="h-6 w-6"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor">
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>
                                
                                       
                                    <span className="flex gap-2 items-center justify-center">
  <span>${product.currentBidPrice}</span>
  <span>Bids: {product.bidsCount}</span>
</span>
                            </div>
                               
                            </div>
                        </div>
                    ))
                )}

                <span className="flex justify-between text-2xl">
                    <h1>Total bids Amount:</h1>
                    <p>$ {bids}</p>
                </span>
            </div>
        </div>
    );
};

export default Auctions;
