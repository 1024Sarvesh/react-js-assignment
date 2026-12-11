import React, { useState } from 'react'
import StudentCard from './components/StudentCard'
import StudentAge from './components/StudentAge'
import StudentCourse from './components/StudentCourse'
import MultipleProp from './components/MultipleProp'
import Profile from './components/Profile'
import ProductCard from './components/ProductCard'
import Availability from './components/Availability'
import Skills from './components/Skill'
import StudentImage from './components/StudentImage'
import StudentInfo from './components/StudentInfo'
import Button from './components/Button'
import Button1 from './components/Button1'
import Alert from './components/Alert'
import Welcome from './components/Welcome'
import ActionButton from './components/ActionButton'
import Child from './components/Child'
import Card from './components/Card'
import CourseCard from './components/CourseCard'
import StudentTable from './components/StudentTable'
import ProductList from './components/productList'
import Profile1 from './components/Profile1'
import StudentDashboard from './components/StudentDashboard'

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const student = {
    name: "Sarvesh",
    age: 19,
    course: "B.Sc",
    city: "Khamaria",
  };
  const user = {
    name: "Neha Verma",
    email: "neha@example.com",
    role: "Student",
    city: "Lucknow",
    image: "https://i.pravatar.cc/150?img=47",
  };
  const products = [
    { id: 1, name: "Laptop", price: 55000 },
    { id: 2, name: "Mobile", price: 25000 },
    { id: 3, name: "Keyboard", price: 1500 },
  ];
  function App2() {
    const showMessage = () => {
      alert("Button clicked!");
    };

    return <ActionButton action={showMessage} />;
  }
  const students = [
    { id: 1, name: "Rahul", age: 21, course: "BCA" },
    { id: 2, name: "Priya", age: 20, course: "MCA" },
    { id: 3, name: "Amit", age: 22, course: "BBA" },
  ];

  return (
    <>
      <StudentCard name="Sarvesh Kumar" />
      <StudentAge age="19" />
      <StudentCourse course="B.Sc" />
      <MultipleProp name="Sarvesh Kumar" Class="B.Sc" gender="Male" />
      <Profile
        name="Neha Yadav"
        email="neha@example.com"
        image="https://img.magnific.com/free-photo/smiling-young-woman-holding-retro-camera_329181-142.jpg?semt=ais_hybrid&w=740&q=80"
      />
      <ProductCard name="Laptop" price={55000} />
      <Availability available={true} />
      <Availability available={false} />
      <Skills skills={["HTML", "CSS", "JavaScript", "React"]} />

      <StudentInfo student={student} />
      <StudentImage
        name="Anjali"
        imageUrl="https://img.magnific.com/free-photo/smiling-young-woman-holding-retro-camera_329181-142.jpg?semt=ais_hybrid&w=740&q=80"
      />
      <Button label="Login" />
      <Button label="Register" />
      <Button label="Submit" />
      <Button1 label="Save" variant="primary" />
      <Button1 label="Cancel" variant="secondary" />
      <Button1 label="Delete" variant="danger" />
      <Button1 label="Success" variant="success" />

      <Alert message="Welcome to our website!" type="info" />
      <Alert message="Registration successful!" type="success" />
      <Alert message="Please check your details." type="warning" />
      <Alert message="Something went wrong!" type="error" />
      <Welcome name="Sarvesh" course="B.Sc" />
      <Welcome name="Amit" />
      <Welcome />
      {App2()}
      <Card>
        <h2 className="text-xl font-bold">Student Details</h2>
        <p>Name: Rahul Sharma</p>
        <p>Course: BCA</p>
      </Card>
      <CourseCard
        name="Full Stack Development"
        duration="6 Months"
        fee={25000}
        description="Learn frontend and backend development."
      />
      <StudentTable students={students} />
      <ProductList products={products} />
      <Profile1 user={user} />
      <div className="p-6">
        <button
          onClick={() => setIsOpen(true)}
          className="rounded-lg bg-blue-600 px-5 py-2 text-white"
        >
          Open Modal
        </button>

        {isOpen && (
          <Modal
            title="Student Information"
            onClose={() => setIsOpen(false)}
          >
            <p className="text-gray-600">
              Welcome to BrightPath Institute!
            </p>
          </Modal>
        )}
      </div>
      <StudentDashboard/>
    </>
  )
}

export default App