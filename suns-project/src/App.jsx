import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import data from "./data/play-by-play.json";

function App() {
  console.log(data);
  console.log(data.actions);
  console.log(data.actions.length);

  return <div>NBA Dashboard</div>
}

export default App
