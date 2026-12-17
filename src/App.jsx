import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Showcase from './pages/Showcase'
import Graphic from './pages/Graphic'
import Interior from './pages/Interior'
import Websites from './pages/Websites'
export default function App() {
  return <Layout><Routes>
    <Route path="/kinetic-typography" element={<Showcase id="kinetic" key="k" />} />
    <Route path="/motion-graphics" element={<Showcase id="motion" key="m" />} />
    <Route path="/graphic-designs" element={<Graphic />} />
    <Route path="/interior-designs" element={<Interior />} />
    <Route path="/websites" element={<Websites />} />
    <Route path="*" element={<Home />} />
  </Routes></Layout>
}
