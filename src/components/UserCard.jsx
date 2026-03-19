import React from 'react'
import batman03 from "../assets/batman03.jpeg"
import "./user.css"

const user = (props) => { // fat arrow function (components)
  return (
    <div className='user-container'> 
      <p id='user_name'> {props.name}</p>
      <img id='user_image' src={batman03} alt="image" />
      <p id='user_desc'>{props.desc}</p>
    </div>
  )
}

export default user
