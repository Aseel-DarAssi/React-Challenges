import { useState, useMemo } from 'react';

const OptimizedSearch = () => {
  const [query, setQuery] = useState('');
  const [items] = useState(
    Array.from({ length: 1000 }, (_, i) => `Item ${i + 1}`)
  );

  const filteredItems = useMemo(() => {
    console.log('Filtering items...');
    return items.filter(item =>
      item.toLowerCase().includes(query.toLowerCase())
    );
  }, [items, query]);

  return (
    <div>
      <input
        type="text"
        placeholder="Search 1000 items..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <p>Found: {filteredItems.length} items</p>
      <ul style={{ maxHeight: '200px', overflow: 'auto' }}>
        {filteredItems.slice(0, 20).map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default OptimizedSearch;