import { useState } from 'react';

const AvailableItems = () => {
  const [showAvailable, setShowAvailable] = useState(false);
  
  const items = [
    { id: 1, name: 'Item 1', available: true },
    { id: 2, name: 'Item 2', available: false },
    { id: 3, name: 'Item 3', available: true }
  ];

  const filteredItems = showAvailable 
    ? items.filter(i => i.available) 
    : items;

  return (
    <div>
      <button onClick={() => setShowAvailable(!showAvailable)}>
        {showAvailable ? 'Show All' : 'Show Available Only'}
      </button>
      <ul>
        {filteredItems.map(item => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default AvailableItems;