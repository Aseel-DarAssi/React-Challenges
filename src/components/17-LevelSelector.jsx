import { useState } from 'react';

const LevelSelector = () => {
  const [level, setLevel] = useState('Beginner');

  return (
    <div>
      <label>Select Level: </label>
      <select value={level} onChange={(e) => setLevel(e.target.value)}>
        <option value="Beginner">Beginner</option>
        <option value="Intermediate">Intermediate</option>
        <option value="Advanced">Advanced</option>
      </select>
      <p>Selected Level: {level}</p>
    </div>
  );
};

export default LevelSelector;