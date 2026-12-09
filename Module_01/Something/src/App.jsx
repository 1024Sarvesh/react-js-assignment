import React, { useState } from 'react'
import myimage from "./assets/girlimage.avif"
import Navbar from './compnents/Navbar'
import Footer from './compnents/Footer'

function App() {

  const [Student, setStudent] = useState({})
  const [name, setName] = useState("")
  const [Class, setClass] = useState("")
  const [Age, setAge] = useState()
  const [course, setCourse] = useState("")

  return (
    <>

    <Navbar/>
      {/* <h1>Name:Sarvesh Kumar</h1>
      <h1>Age:19</h1>
      <h1>City:Khamaria</h1>
      {console.log("lhkgfcnxdbzcv")} */}

      <div>
        <h1>Student Introduction</h1>

        <h2>Personal Details</h2>

        <div>
          <h1>My Student Introduction</h1>

          <img
            src={myimage}
            alt="Student"
            width="250"
          />
        </div>

        <p>Name: fatima Bano</p>
        <p>Course: BCA</p>
        <p>College: SRLDC</p>
        <p>City: Mirzapur</p>

        <h2>My Hobbies</h2>
        <ul>
          <li>Reading</li>
          <li>Coding</li>
          <li>Playing Games</li>
        </ul>
      </div>


<Footer/>
    </>
  )
}

export default App