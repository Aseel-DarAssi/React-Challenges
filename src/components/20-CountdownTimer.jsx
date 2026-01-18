import { useState, useEffect } from 'react';

const CountdownTimer = () => {
  const [count, setCount] = useState(10);

  useEffect(() => {
    if (count <= 0) return;

    const intervalId = setInterval(() => {
      setCount(prev => prev - 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [count]);

  return (
    <div>
      <h2>Countdown: {count}</h2>
      {count === 0 && <p>Time's up! 🎉</p>}
    </div>
  );
};

export default CountdownTimer;