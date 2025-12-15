import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from "./components/navbar.jsx"
import Home from "./pages/Home.jsx"
import Books from "./pages/Books.jsx"
import BookDetails from "./pages/BookDetails.jsx"

import { BrowserRouter, Routes, Route, Link, Outlet } from 'react-router-dom';

function App() {

  return (

    <BrowserRouter>
      <Navbar />


      <Routes>
        <Route path="/" element={<Home />} />
        <Route Route path="/books" element={<Books />} />
        <Route path="/books/:id" element={<BookDetails />} />
      </Routes>
    </BrowserRouter>





  )
}

export default App
