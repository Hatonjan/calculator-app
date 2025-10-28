import {
  useState,
  useRef
} from "react"; 
import xButton from './assets/x-button.png' 
import "./App.css";


function App() { 
  const inputRef = useRef(null); 
  const resultRef = useRef(null); 
  const [result, setResult] = useState(0); 

  function plus(e) { 
    e.preventDefault(); 
    setResult((result) => result + Number(inputRef.current.value)); 
  }; 

  function minus(e) {  
    e.preventDefault(); 
    setResult((result) => result - Number(inputRef.current.value)); 
  };

  function times(e) { 
    e.preventDefault(); 
    setResult((result) => result * Number(inputRef.current.value)); 
  }; 

  function divide(e) { 
    e.preventDefault(); 
    setResult((result) => result / Number(inputRef.current.value)); 
  };

  function resetInput(e) { 
    e.preventDefault();
    inputRef.current.value = 0
  }; 

  function resetResult(e) { 
    e.preventDefault(); 
    setResult((result) => result - result); 
    inputRef.current.value = 0
  }; 

  return ( 
    <div className="App"> 
      <div> 
        <h1>React Calculator</h1> 
      </div> 
      <form> 
        <p ref={ resultRef }> 
          { result } 
        </p> 
        <input 
          ref={inputRef} 
          type="number" 
          placeholder="Type a number" 
        />         
        <button onClick={plus}>+</button> 
        <button onClick={minus}>-</button> 
        <button onClick={times}>×</button> 
        <button onClick={divide}>÷</button> 
        <button onClick={resetInput}> <img src={ xButton }/> </button> 
        <button onClick={resetResult}>AC</button> 
      </form> 
    </div> 
  ); 
} 

export default App; 
