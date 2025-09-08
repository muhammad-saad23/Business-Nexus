import React, { Children } from 'react'
import Topbar from './Topbar'
import Sidebar from './Sidebar'
import { useState } from 'react';
function AdminLayout({children}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    
     <div className="grid grid-cols-[auto_1fr] grid-rows-[auto_1fr] min-h-screen bg-gray-100">
      
    {/* Topbar spans both columns */}
    <div className="col-span-2">
      <Topbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} toggleMenu={toggleMenu} />
    </div>

    {/* Sidebar is in the first column, spanning to the bottom */}
    <Sidebar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} toggleMenu={toggleMenu} />

    {/* Main content is in the second column */}
    <main className="flex-1 px-3 py-0.5 overflow-y-auto">
     {children}
    </main>
  </div>
  )
}

export default AdminLayout
