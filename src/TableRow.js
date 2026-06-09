import React from 'react';

// Part 3: Separate component receiving data via props
const TableRow = ({ coin }) => {
  return (
    <tr>
      <td>
        <img 
          src={coin.image} 
          alt={coin.name} 
          style={{ width: '24px', marginRight: '8px', verticalAlign: 'middle' }} 
        />
        {coin.name}
      </td>
      <td>{coin.symbol.toUpperCase()}</td>
      <td>${coin.current_price.toLocaleString()}</td>
      <td>${coin.total_volume.toLocaleString()}</td>
      <td style={{ color: coin.price_change_percentage_24h > 0 ? 'green' : 'red' }}>
        {coin.price_change_percentage_24h.toFixed(2)}%
      </td>
      <td>Mkt Cap: ${coin.market_cap.toLocaleString()}</td>
    </tr>
  );
};

export default TableRow;