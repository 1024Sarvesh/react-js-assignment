import React from 'react'
import images from "./assets/images.jpg"

function App() {
  const Name = "Ayush Yadav";
  const Age = 14
  const a = 8;
  const b = 10;
  const myColor = "red";
  const isAdmin = true;


  function greet() {
    return "Hello Student!";
  }

  function multiply(a, b) {
    return a * b;
  }

  const name = "Sarvesh";
  const age = 20;
  const course = "BCA";
  const isLoggedIn = true;
  const marks = 75;

  const studentName = "Rahul";
  const totalMarks = 100;

  const percentage = (marks / totalMarks) * 100;

  function Card(props) {
    return (
      <div className="card">
        {props.children}
      </div>
    );
  }

  const productName = "Laptop";
  const price = 50000;



  return (
    <>
      <h1>
        Name:{Name}
      </h1>
      <p>
        Age:{Age} <br />
      </p>
      {
        a + b
      }

      <h1>Current Year: {new Date().getFullYear()}</h1>;
      <div>
        <h1>Student Profile</h1>
        <h2>Name: Sarvesh Kumar</h2>
        <p>Age: 19</p>
        <p>Course: BCA</p>
        <p>College: SRLDC</p>
      </div>

      <ul>
        <li>JavaScript</li>
        <li>Python</li>
        <li>Java</li>
        <li>C++</li>
        <li>PHP</li>
      </ul>
      <ol>
        <li>HTML</li>
        <li>CSS</li>
        <li>JavaScript</li>
        <li>React</li>
        <li>Node.js</li>
      </ol>

      <div>
        <h1>My Image</h1>
        <img
          src={images}
          alt="Sample"
          width="200"
        />
      </div>

      <a href="https://www.google.com" target="_blank" rel="noreferrer">
        Visit Google
      </a>
      <h1 className="heading">Welcome to React</h1>;

      <button
        style={{
          backgroundColor: "blue",
          color: "white",
          padding: "10px",
          borderRadius: "5px"
        }}
      >
        Click Me
      </button>

      <h1 style={{ color: myColor }}>Hello React</h1>;

      <h1>{greet()}</h1>
      <h1>{multiply(4, 5)}</h1>
      <h1>{`Welcome ${name} to React!`}</h1>;

      <h1>
        {isLoggedIn ? "Welcome Back!" : "Please Login"}
      </h1>
      <h1>
        {marks >= 40 ? "Pass" : "Fail"}
      </h1>
      <div>
        <h1>Dashboard</h1>
        {isAdmin && <p>Welcome Admin!</p>}
      </div>

      <h1>Hello React</h1>
      <p>Welcome to JSX</p>
      <button>Click Me</button>

      <h1>Hello</h1>
      <p>Welcome to React</p>


      <Card>
        <h1>Student Details</h1>
        <p>Name: Sarvesh Kumar</p>
        <p>Course: BCA</p>
      </Card>

      <div>
        <h2>Student Card</h2>
        <h3>Name: {name}</h3>
        <p>Age: {age}</p>
        <p>Course: {course}</p>
      </div>

      <div className="product">
        <h2>{productName}</h2>
        <img src={images} alt={productName} width="200" />
        <p>Price: ₹{price}</p>
      </div>

      <div>
        <h1>Student Report Card</h1>

        <h2>Name: {studentName}</h2>

        <p>Marks: {marks}/{totalMarks}</p>

        <p>Percentage: {percentage}%</p>

        <h3>
          Result: {percentage >= 40 ? "Pass" : "Fail"}
        </h3>

        {percentage >= 90 && <p>Grade: A+</p>}
        {percentage >= 75 && percentage < 90 && <p>Grade: A</p>}
        {percentage >= 60 && percentage < 75 && <p>Grade: B</p>}
        {percentage >= 40 && percentage < 60 && <p>Grade: C</p>}
        {percentage < 40 && <p>Grade: F</p>}
      </div>

    </>


  )
}

export default App