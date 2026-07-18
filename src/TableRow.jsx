import React from 'react';

const TableRow = ({ coin, index }) => {
  return (
    <tr>
      <td>{index + 1}</td>
      <td style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <img src={coin.image} alt={coin.name} width="24" height="24" />
        <strong>{coin.name}</strong> ({coin.symbol.toUpperCase()})
      </td>
      <td>${coin.current_price.toLocaleString()}</td>
      <td>${coin.total_volume.toLocaleString()}</td>
      <td style={{ color: coin.price_change_percentage_24h >= 0 ? 'green' : 'red', fontWeight: 'bold' }}>
        {coin.price_change_percentage_24h.toFixed(2)}%
      </td>
      <td>${coin.market_cap.toLocaleString()}</td>
    </tr>
  );
};

export default TableRow;