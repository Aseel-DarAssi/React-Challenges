import { useState } from 'react';

const ShowHideText = () => {
  const [show, setShow] = useState(false);

  return (
    <div>
      <button onClick={() => setShow(!show)}>
        {show ? 'Hide' : 'Show'}
      </button>
      {show && <p>This is the hidden text!</p>}
    </div>
  );
};

export default ShowHideText;