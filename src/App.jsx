import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  function hello2 (name){
    console.log("hello Mr."+name);
  }
 

  return (
    <>
      <h1>Hello janith</h1>
      <div id="wrapper">
       
        <button onClick={() => hello2("wijekoon")}>click here</button>

      </div>
    </>
  )
}

export default App
