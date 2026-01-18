import React from 'react';

const TableRow = ({ coin }) => {
  const isNegative = coin.price_change_percentage_24h < 0;

  return (
    <tr>
      <td>
        <img src={coin.image} alt={coin.name} width="25" style={{ marginRight: '12px' }} />
        <span style={{ fontWeight: '600' }}>{coin.name}</span>
      </td>
      <td style={{ color: '#888' }}>{coin.symbol.toUpperCase()}</td>
      <td className="price-cell">${coin.current_price.toLocaleString()}</td>
      <td className={isNegative ? 'negative' : 'positive'}>
        {isNegative ? '▼' : '▲'} {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
      </td>
      <td>${coin.market_cap.toLocaleString()}</td>
    </tr>
  );
};

export default TableRow;