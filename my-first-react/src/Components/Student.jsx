import React from 'react'

function Student(props) {

  return (
    <div>
      <h1>student name:{props.name}</h1>
      <p>Age: {props.age}</p>
      <p>Course: {props.course}</p>
    </div>
  )
}

export default Student