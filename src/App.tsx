import { Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import './App.css'
import Menu from './component/menu'
import HeroSection from './component/HeroSection'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Menu />
      <Routes>
        <Route path="/" element={<HeroSection title="Home" description="Este es el Inicio" />} />
        <Route path="/blog" element={<HeroSection title="Blog" description="Este es mi Blog" />} />
        <Route path="/us" element={<HeroSection title="Us" description="Este es mi Nosotros" />} />
      </Routes>
    </>
  );
};

export default App
