import React from 'react'

function MultipleProp({name,Class,gender}) {
  return (
   <>
   <div className="rounded-lg border p-4">
      <h2 className="font-bold">{name}</h2>
      <p>Class: {Class}</p>
      <p>Gender: {gender}</p>
    </div>
   </>
  )
}

export default MultipleProp