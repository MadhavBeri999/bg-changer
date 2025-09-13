

import { useState } from 'react'
import './App.css'

function App() {
  const[color,setColor] =useState("olive")
  
  

  return (
    <>
    <div className='h-screen w-screen flex justify-center' style={{backgroundColor:color}}>
      <div className='fixed bottom-12 rounded-2xl p-4 bg-amber-200 flex flex-wrap justify-center gap-3   '>
        <button onClick={()=>{setColor("red")}} className='ronded-4xl p-3 shadow-2xl cursor-pointer hover:translate-x-0.5 hover:shadow-4xl hover:border-2 hover:border-green-500 bg-red-600'>Red</button>
        <button onClick={()=>{setColor("purple")}} className='ronded-4xl p-3 shadow-2xl cursor-pointer hover:translate-x-0.5 hover:shadow-4xl hover:border-2 hover:border-green-500 bg-purple-600'>Purple</button>
        <button onClick={()=>{setColor("green")}} className='ronded-4xl p-3 shadow-2xl cursor-pointer hover:translate-x-0.5 hover:shadow-4xl hover:border-2 hover:border-green-500 bg-green-800'>green</button>
        <button onClick={()=>{setColor("blue")}} className='ronded-4xl p-3 shadow-2xl cursor-pointer hover:translate-x-0.5 hover:shadow-4xl hover:border-2 hover:border-green-500 bg-blue-600'>blue</button>
        <button onClick={()=>{setColor("gray")}} className='ronded-4xl p-3 shadow-2xl cursor-pointer hover:translate-x-0.5 hover:shadow-4xl hover:border-2 hover:border-green-500 bg-gray-600'>gray</button>
        <button onClick={()=>{setColor("pink")}} className='ronded-4xl p-3 shadow-2xl cursor-pointer hover:translate-x-0.5 hover:shadow-4xl hover:border-2 hover:border-green-500 bg-pink-600'>pink</button>
        <button onClick={()=>{setColor("aquamarine")}} className='ronded-4xl p-3 shadow-2xl cursor-pointer hover:translate-x-0.5 hover:shadow-4xl hover:border-2 hover:border-green-500 bg-aquamarine'>aqua marine</button>
        <button onClick={()=>{setColor("orange")}} className='ronded-4xl p-3 shadow-2xl cursor-pointer hover:translate-x-0.5 hover:shadow-4xl hover:border-2 hover:border-green-500 bg-orange-600'>orange</button>





      </div>
      

    </div>
    
      
    </>
  )
}

export default App
