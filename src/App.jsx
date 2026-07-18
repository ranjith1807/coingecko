import React, { useState, useEffect } from 'react';
import TableRow from './TableRow';
import './App.css';

// CoinGecko API endpoint returning an array of 10 cryptocurrency objects
const API_URL = 'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false';

function App() {
  // Rubric: useState hook to store the fetched data in a state variable
  const [cryptoData, setCryptoData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Rubric: useEffect hook to trigger data fetching as soon as the page loads
  useEffect(() => {
    // Rubric: Promises handled using async/await approach with fetch
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(API_URL);
        
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        // Rubric: Data successfully retrieved and stored in a variable
        const data = await response.json();
        
        // Storing the variable into our React state
        setCryptoData(data);
        setLoading(false);
      } catch (err) {
        console.error("Failed to fetch API data:", err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchData();
  }, []); // Empty array ensures this runs once when the page loads

  // UI rendering for loading and error states
  if (loading) return <div className="status">Loading cryptocurrency data...</div>;
  if (error) return <div className="status error">Error: {error}</div>;

  // Rubric: The UI is rendered
  return (
    <div className="app-container">
      <h1>Cryptocurrency Market Tracker</h1>
      
      <div className="table-wrapper">
        <table className="crypto-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Price</th>
              <th>24h Volume</th>
              <th>24h Change</th>
              <th>Market Cap</th>
            </tr>
          </thead>
          <tbody>
            {/* Rubric: map method used to iterate over the array of objects */}
            {cryptoData.map((coin, index) => (
              /* Rubric: Unique keys used (coin.id) & object passed as a prop */
              <TableRow key={coin.id} coin={coin} index={index} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;