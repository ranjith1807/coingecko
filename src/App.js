import React, { useState, useEffect } from 'react';
import TableRow from './TableRow';
import './App.css'; // Optional styling

const API_URL = 'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false';

function App() {
  // Part 2: State management for API data and loading/error handling
  const [cryptoData, setCryptoData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Part 1 & 2: Fetch data inside useEffect on initial page load
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        // Store the accurately fetched data array in state
        setCryptoData(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchData();
  }, []); // Empty dependency array ensures this runs exactly once on mount

  if (loading) return <div className="loading">Loading cryptocurrency data...</div>;
  if (error) return <div className="error">Error fetching data: {error}</div>;

  return (
    <div className="app-container">
      <h1>Cryptocurrency Dashboard</h1>
      <table className="crypto-table">
        <thead>
          <tr>
            <th>Coin</th>
            <th>Symbol</th>
            <th>Price</th>
            <th>Total Volume</th>
            <th>24h Change</th>
            <th>Market Cap</th>
          </tr>
        </thead>
        <tbody>
          {/* Part 4: Mapping over data array with unique keys */}
          {cryptoData.map((coin) => (
            <TableRow key={coin.id} coin={coin} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;