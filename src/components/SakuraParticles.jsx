import React from 'react'
import '../index.css'
import Pla1n from '../assets/pla2 (3).png'


function SakuraParticles() {
  return (
    <>
      {Array.from({ length: 20 }).map((_, index) => (
  <span
    key={index}
    className="sakura-particle"
    style={{
      left: `${Math.random() * 100}%`,
      animationDelay: `${Math.random() * 12}s`,
      animationDuration: `${8 + Math.random() * 10}s`,
    }}
  >
    <img src={Pla1n} alt="Sakura Petal" className="w-6 h-6" />
  </span>
))}
    </>
  )
}

export default SakuraParticles
