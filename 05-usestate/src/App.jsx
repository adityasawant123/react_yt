import React, { useState } from 'react'

function App() {

  let [num,setNum]=useState({user:'Aditya',age:22});

  function increase()
  {
       let newNum={...num}
       newNum.user='Sanket'
       

       setNum(newNum)
  }
  function decrease()
  {
      setNum(num-1)
  }
  return (
    <div>
      <h1>Count is:{num.user} ,{num.age}</h1>
      <button onClick={increase}>increase</button>
      <button onClick={decrease}>decrease</button>
    </div>
  )
}

export default App
