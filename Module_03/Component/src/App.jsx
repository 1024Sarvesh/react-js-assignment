import { useState } from "react";

// Layout Components
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import DashboardLayout from "./components/layout/DashboardLayout";

import Navbar from "./components/navigation/Navbar";

import About from "./components/sections/About";
import Contact from "./components/sections/Contact";

import StudentCard from "./components/cards/Studentcard";
import ProductCard from "./components/cards/Productcard";
import CourseCard from "./components/cards/Coursecard";

import Dashboard from "./components/dashboard/Dashboard";
import Profile from "./components/dashboard/Profile";

import Section from "./components/common/Section";
import Button from "./components/common/Button";
import Modal from "./components/common/Modal";

function App() {

  const [showModal, setShowModal] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">

      <Header />

      <Navbar />

      <section
        id="home"
        className="bg-blue-950 text-white py-24 px-6 text-center"
      >

        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Welcome to BrightPath Institute
        </h1>

        <p className="text-blue-200 text-lg mb-8">
          Learn Today, Lead Tomorrow
        </p>

        <Button
          variant="secondary"
          onClick={() => setShowModal(true)}
        >
          Apply Now
        </Button>

      </section>

      <About />

      <Section
        id="courses"
        title="Our Courses"
        subtitle="Choose the right course for your future"
      >

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

          <CourseCard
            title="Web Development"
            duration="6 Months"
            fees="15000"
          />

          <CourseCard
            title="Python Programming"
            duration="3 Months"
            fees="8000"
          />

          <CourseCard
            title="Data Science"
            duration="8 Months"
            fees="25000"
          />

        </div>

      </Section>

      <Section
        id="students"
        title="Our Students"
        subtitle="Meet our talented students"
      >

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

          <StudentCard
            name="Rahul Sharma"
            course="BCA"
            year="2nd Year"
          />

          <StudentCard
            name="Priya Singh"
            course="BBA"
            year="1st Year"
          />

          <StudentCard
            name="Amit Verma"
            course="MCA"
            year="3rd Year"
          />

        </div>

      </Section>

      <Section
        title="Our Products"
        subtitle="Explore our institute products"
      >

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">

          <ProductCard
            name="Laptop"
            price="45000"
            category="Electronics"
          />

          <ProductCard
            name="Mobile"
            price="15000"
            category="Electronics"
          />

          <ProductCard
            name="Keyboard"
            price="1000"
            category="Accessories"
          />

          <ProductCard
            name="Mouse"
            price="500"
            category="Accessories"
          />

          <ProductCard
            name="Headphones"
            price="2000"
            category="Electronics"
          />

        </div>

      </Section>

      <Section
        title="Student Profile"
        subtitle="Manage your student information"
      >
        <Profile />
      </Section>

      <Section
        title="Student Dashboard"
        subtitle="Your academic overview"
      >

        <DashboardLayout>
          <Dashboard />
        </DashboardLayout>

      </Section>

      <Contact />

      <Footer />

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      >

        <h2 className="text-2xl font-bold text-blue-950 mb-5">
          Apply for Admission
        </h2>

        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Application submitted!");
            setShowModal(false);
          }}
        >

          <input
            type="text"
            placeholder="Your Name"
            required
            className="w-full border rounded-lg p-3"
          />

          <input
            type="email"
            placeholder="Your Email"
            required
            className="w-full border rounded-lg p-3"
          />

          <select
            required
            className="w-full border rounded-lg p-3"
            defaultValue=""
          >
            <option value="" disabled>
              Select Course
            </option>
            <option>BCA</option>
            <option>BBA</option>
            <option>MCA</option>
          </select>

          <Button type="submit">
            Submit Application
          </Button>

        </form>

      </Modal>

    </div>
  );
}

export default App;