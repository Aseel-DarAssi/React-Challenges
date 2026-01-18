import { useState } from 'react';

const ToggleButton = () => {
  const [isOn, setIsOn] = useState(false);

  return (
    <button onClick={() => setIsOn(v => !v)}>
      {isOn ? 'ON' : 'OFF'}
    </button>
  );
};

export default ToggleButton;