'use client'
import { useEffect, useState } from "react";

export default function Home() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("component loaded");
  }, []);

  useEffect(() => {
    console.log("count updated");
  }, [count]);

  console.log("component rendered");

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}
