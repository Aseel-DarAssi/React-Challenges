import { useState } from 'react';

const SortingList = () => {
  const [items, setItems] = useState([
    { id: 1, name: 'Banana', price: 2 },
    { id: 2, name: 'Apple', price: 3 },
    { id: 3, name: 'Orange', price: 1.5 }
  ]);
  const [sortBy, setSortBy] = useState('name');
  const [order, setOrder] = useState('asc');

  const sortedItems = [...items].sort((a, b) => {
    if (order === 'asc') {
      return a[sortBy] > b[sortBy] ? 1 : -1;
    } else {
      return a[sortBy] < b[sortBy] ? 1 : -1;
    }
  });

  const toggleSort = (field) => {
    if (sortBy === field) {
      setOrder(order === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setOrder('asc');
    }
  };

  return (
    <div>
      <button onClick={() => toggleSort('name')}>
        Sort by Name {sortBy === 'name' ? (order === 'asc' ? '↑' : '↓') : ''}
      </button>
      <button onClick={() => toggleSort('price')}>
        Sort by Price {sortBy === 'price' ? (order === 'asc' ? '↑' : '↓') : ''}
      </button>
      
      <ul>
        {sortedItems.map(item => (
          <li key={item.id}>
            {item.name} - ${item.price}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SortingList;