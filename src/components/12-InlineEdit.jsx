import { useState } from 'react';

const InlineEdit = () => {
  const [items, setItems] = useState([
    { id: 1, text: 'Task 1' },
    { id: 2, text: 'Task 2' }
  ]);
  const [editingId, setEditingId] = useState(null);
  const [editingValue, setEditingValue] = useState('');

  const startEdit = (id, text) => {
    setEditingId(id);
    setEditingValue(text);
  };

  const saveEdit = (id) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, text: editingValue } : item
    ));
    setEditingId(null);
  };

  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>
          {editingId === item.id ? (
            <>
              <input
                value={editingValue}
                onChange={(e) => setEditingValue(e.target.value)}
              />
              <button onClick={() => saveEdit(item.id)}>Save</button>
            </>
          ) : (
            <>
              {item.text}
              <button onClick={() => startEdit(item.id, item.text)}>
                Edit
              </button>
            </>
          )}
        </li>
      ))}
    </ul>
  );
};

export default InlineEdit;