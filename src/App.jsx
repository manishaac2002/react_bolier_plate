import { useEffect, useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import gsap from "gsap";
import { SplitText } from 'gsap/all'

gsap.registerPlugin(SplitText);

function App() {
  const [count, setCount] = useState(0)
  const textRef = useRef(null);
  useEffect(() => {
    const split = new SplitText(textRef.current, { type: "chars" });
    gsap.from(split.chars, {
      opacity: 0,
      y: 30,
      duration: 0.6,
      stagger: 0.05,
      ease: "power2.out",
    });
  }, []);

  return (
    <>
      <div>
        <h1 className='bg-red-200 text-4xl text-black'>Hello world</h1>
        <h1 ref={textRef} className="text-4xl font-bold text-black">
        Hello, you!
      </h1>

        
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
