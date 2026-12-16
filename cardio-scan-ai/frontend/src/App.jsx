import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Predict from './pages/Predict';
import Methodology from './pages/Methodology';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen font-sans antialiased text-slate-900 bg-slate-50">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/predict" element={<Predict />} />
            <Route path="/methodology" element={<Methodology />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
