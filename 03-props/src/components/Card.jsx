import React from 'react'

function Card(props) {
  return (
    <>
      <div className='card'>
        <img src={props.img}></img>
        <h1>Name:{props.user}</h1>
        <h2>Rollno:{props.rollno}</h2>
        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit.</p>
        <button>View Card</button>
      </div>
    </>
  )
}

export default Card






