import { useEffect, useState } from 'react';
import logo from './logo.svg';
import './App.css';

function App() {

  const [text,setText] = useState('');

  // // Variation-1 : Hare ek render pe run hoga
  // useEffect (() =>{
  //   console.log("UI Rendering Done");
  // });

  // // Variation-2 : first render pe run hoga
  //  useEffect (() =>{
  //    console.log("UI Rendering Done");
  //  },[]);

  // Variation-3 : whenever dependency changes
  useEffect (() =>{
    console.log("Change Observed");
  },[text]);

  function changeHandler(event){
    console.log(text);
    setText(event.target.value);
  }

  return (
    <div className="App">
      <input type='text' onChange={changeHandler}></input>
    </div>
  );
}

export default App;
