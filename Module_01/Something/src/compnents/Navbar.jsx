import React from 'react'

function Navbar() {
  return (
   <>
   <nav className="flex justify-between items-center bg-[#222] text-white px-[15px] py-[30px]">
      <h2>My Website</h2>

      <ul className='flex gap-5 list-none'>
        <li>Home</li>
        <li>About</li>
        <li>Services</li>
        <li>Contact</li>
      </ul>
    </nav>
   </>
  )
}

export default Navbar