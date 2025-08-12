import React from 'react';
import './App.css';
import { useState, useEffect } from 'react';
import { fetchCoins } from './api/coinGecko';
import CoinList from './components/CoinList';
import SearchBar from './components/SearchBar';

const App = () => {

  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState("");
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {

    const fetchData = async () => {
      try {
        const response = await fetch ("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=false");
        
        const data = await response.json();
        setCoins(data);
        setLoading(false);
      } catch (error){
        console.error("Error fetching data", error)
        setLoading(false)
      }
    }
    fetchData();
    
  }, [])

  const filteredCoins = coins.filter((coin) => 
    coin.name.toLowerCase().includes(searchTerm.toLowerCase()))

    return (
      <div className="app">
        <h1>Crypto Dashboard</h1>
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>
        {loading ? (
          <p className='loading'>Loading data...</p>
        ) : (
          <CoinList coins = {filteredCoins}/>
        )}
      
      </div>
    );
}


export default App;
