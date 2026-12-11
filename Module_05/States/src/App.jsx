import React, { useState } from 'react'

function App() {

  const [counter, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false);
  const [dark, setDark] = useState(false)
  const [isClicked, setIsClicked] = useState(false);
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(likes);
  const [text, setText] = useState('');
  const [celsius, setCelsius] = useState('');
  const [fahrenheit, setFahrenheit] = useState('');

  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState(null);
  const [studentName, setStudentName] = useState("Rahul");

  const [students, setStudents] = useState([
    "Rahul",
    "Amit",
    "Priya"
  ]);

  const [product, setProduct] = useState({
    name: "Laptop",
    price: 50000,
    brand: "HP"
  });
  const [name, setName] = useState("");

  const addStudent = () => {
    if (name.trim() !== "") {
      setStudents([...students, name]);
      setName("");
    }
  };

  const deleteStudent = (index) => {
    setStudents(students.filter((_, i) => i !== index));
  };

  const updateStudent = (index) => {
    const updatedStudents = students.map((student, i) =>
      i === index ? "Rohit" : student
    );

    setStudents(updatedStudents);
  };


  const calculate = (operator) => {
    const a = parseFloat(num1);
    const b = parseFloat(num2);

    if (operator === '+') {
      setResult(a + b);
    }
    if (operator === '-') {
      setResult(a - b);
    }
    if (operator === '*') {
      setResult(a * b);
    }
    if (operator === '/') {
      setResult(b !== 0 ? a / b : 'Cannot divide by zero');
    }
  };

  const handleCelsiusChange = (e) => {
    const value = e.target.value;
    setCelsius(value);

    if (value === '') {
      setFahrenheit('');
    } else {
      const converted = (parseFloat(value) * 9) / 5 + 32;
      setFahrenheit(converted.toFixed(1));
    }
  };



  const handleFahrenheitChange = (e) => {
    const value = e.target.value;
    setFahrenheit(value);

    if (value === '') {
      setCelsius('');
    } else {
      const converted = ((parseFloat(value) - 32) * 5) / 9;
      setCelsius(converted.toFixed(1));
    }
  };

  const updatePrice = () => {
    setProduct({
      ...product,
      price: 45000
    });
  };

  const [student, setStudent] = useState({
    name: "Rahul",
    age: 20,
    course: "BCA"
  });

  const updateStudent1 = () => {
    setStudent({
      ...student,
      name: "Amit",
      age: 21,
      course: "MCA"
    });
  };

  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const [activeTab, setActiveTab] = useState("Home");

  


  return (
    <div className={`min-h-screen p-6 ${dark ? 'text-white bg-black' : 'text-black bg-white'}`}>
      <div className='text-center'>
        <div className="text-6xl ">
          {counter}
        </div>

        <button className='border px-3 py-2 mr-3 rounded-xl text-semibold text-xl' onClick={() => setCount((prev) => Math.max(prev - 1, 0))}>
          Decrement (-)
        </button>

        <button className='border px-3 py-2 mr-3 rounded-xl text-semibold text-xl' onClick={() => setCount((prev) => prev + 1)}>
          Increment (+)
        </button>
        <button className='border px-3 py-2 mr-3 rounded-xl text-semibold text-xl' onClick={() => setCount((prev) => prev + 5)}>
          Large Increment (+)
        </button>
        <button className='border px-3 py-2 mr-3 rounded-xl text-semibold text-xl' onClick={() => setCount(0)}>
          Reset
        </button>
      </div>

      <div>
        <button className='border px-2 py-1 mr-3 rounded-xl text-semibold text-5' onClick={() => {
          setIsVisible((prev) => !prev)
        }}>
          {isVisible ? "Hide Text" : "Show Text"}
        </button>

        {isVisible && (
          <p>This is the secret text that can be toggled on and off.</p>
        )}
      </div>



      <button className='border px-2 py-1 mr-3 rounded-xl text-semibold text-5' onClick={() => {
        setDark((prev) => !prev)

      }}>
        {dark ? "Light" : "Dark"}
      </button>

      <button
        onClick={() => setIsClicked(!isClicked)}
        className="px-4 py-2 rounded-lg font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors"
      >
        {isClicked ? 'Clicked!' : 'Click Me'}
      </button>
      <button
        onClick={() => setLikes(likes + 1)}
        className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium bg-pink-600 text-white hover:bg-pink-700 transition-colors"
      >
        <span>👍 Like</span>
        <span>({likes})</span>
      </button>

      <button
        onClick={() => setDislikes(dislikes + 1)}
        className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium bg-gray-800 text-white hover:bg-gray-900 transition-colors"
      >
        <span>👎 Dislike</span>
        <span>({dislikes})</span>
      </button>
      <textarea
        rows="4"
        cols="20"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Start typing here..."
        className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <p className="mt-2 text-lg text-gray-600 text-center">
        Characters: <span className="font-semibold text-gray-900">{text.length}</span>
      </p>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Celsius (°C)
        </label>
        <input
          type="number"
          value={celsius}
          onChange={handleCelsiusChange}
          placeholder="0"
          className="w-[25%] p-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Fahrenheit (°F)
        </label>
        <input
          type="number"
          value={fahrenheit}
          onChange={handleFahrenheitChange}
          placeholder="32"
          className="w-[25%] p-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div>


        <input
          type="number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
          placeholder="First number"
          className='border mr-2 rounded shadow-xl'
        />
        <input
          type="number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
          placeholder="Second number"
          className='border mr-2 rounded shadow-xl'
        />
        <div>
          <button className='border rounded px-2 py-0.5 shadow mr-2' onClick={() => calculate('+')}>+</button>
          <button className='border rounded px-2 py-0.5 shadow mr-2' onClick={() => calculate('-')}>-</button>
          <button className='border rounded px-2 py-0.5 shadow mr-2' onClick={() => calculate('*')}>*</button>
          <button className='border rounded px-2 py-0.5 shadow mr-2' onClick={() => calculate('/')}>/</button>
        </div>

        {result !== null && <p>Result: {result}</p>}
      </div>

      <div className='m-4 border w-full rounded-2xl'>
        <h2>Student Name: {studentName}</h2>
        <button onClick={() => setStudentName("Amit")}>
          Change Name
        </button>
      </div>

      <div className='m-4 border w-full rounded-2xl'>
        <h2>Student List</h2>
        {students.map((name, index) => (
          <p key={index}>{name}</p>
        ))}
      </div>


      <div className='m-4 border w-full rounded-2xl'>
        <h2>Student List</h2>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter student name"
        />

        <button onClick={addStudent}>Add Student</button>
<div className='m-4 border  rounded-2xl'>

        {students.map((student, index) => (
          <p key={index}>{student}</p>
        ))}
        </div>
      </div>
      <div className='m-4 border w-full rounded-2xl'>

        {students.map((student, index) => (
          <p key={index}>
            {student}
            <button onClick={() => deleteStudent(index)}>
              Delete
            </button>
          </p>
        ))}
      </div>
      <div className='m-4 border w-full rounded-2xl'>

        {students.map((student, index) => (
          <p key={index}>
            {student}
            <button onClick={() => updateStudent(index)}>
              Update
            </button>
          </p>
        ))}
      </div>

      <div className='m-4 border w-full rounded-2xl'>
        <h2>Product Details</h2>
        <p>Name: {product.name}</p>
        <p>Price: ₹{product.price}</p>
        <p>Brand: {product.brand}</p>
      </div>

      <div className='m-4 border w-full rounded-2xl'>
        <h2>{product.name}</h2>
        <h3>Price: ₹{product.price}</h3>

        <button onClick={updatePrice}>
          Update Price
        </button>
      </div>
      <div className='m-4 border w-full rounded-2xl'>
        <h2>Student Details</h2>
        <p>Name: {student.name}</p>
        <p>Age: {student.age}</p>
        <p>Course: {student.course}</p>

        <button onClick={updateStudent}>
          Update Details
        </button>
      </div>


      <div className='m-4 border w-full rounded-2xl'>
        <h2>Shopping Cart</h2>

        <button onClick={() => addToCart("Laptop")}>
          Add Laptop
        </button>

        <button onClick={() => addToCart("Mobile")}>
          Add Mobile
        </button>

        <h3>Cart Items:</h3>

        {cart.map((item, index) => (
          <p key={index}>
            {item}
            <button onClick={() => removeFromCart(index)}>
              Remove
            </button>
          </p>
        ))}

        <h3>Total Items: {cart.length}</h3>
      </div>





    </div>


  )
}

export default App