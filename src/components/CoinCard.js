import React from 'react'
import './coinCard.css'

const CoinCard = ({ coin }) => {

   return (
      <div className="coin-card">
            <img 
            className='coin-card_img'
            src= {coin.image}
            alt= {coin.name}
            width= "30"
            height= "30"
            />
            <h3 className="coin-card_title">{coin.name}</h3>
            <p className="coin-card_price">${coin.current_price}</p>
            <p 
            className= {
                coin.price_change_percentage_24h >= 0
                ? "coin-card__change up"
                : "coin-card__change down"
            }
            >
                {coin.price_change_percentage_24h.toFixed(2)}%
            </p>
        </div>
);
}

export default CoinCard