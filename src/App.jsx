import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Import components from the components folder
import Home from "./components/Home";
import Products from "./components/products";
import About from "./components/About";
import Contact from "./components/contact";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
};

export default App;
