'use client';

import { useState, useEffect } from 'react';

export default function MyComponent() {
  const [count, setCount] = useState(0);
  const [count2, setCount2] = useState(0);
  
  useEffect(() => {
    console.log('useEffect sans variable');
  }, []);

  useEffect(() => {
    console.log('useEffect avec count');
  }, [count]);

  useEffect(() => {
    console.log('useEffect avec count et count2');
  }, [count, count2]);

  return(
    <div className="AN-225">
      <div>My Component</div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <p>Count2: {count2}</p>
      <button onClick={() => setCount2(count2 + 1)}>Increment</button>
    </div>
  );
}