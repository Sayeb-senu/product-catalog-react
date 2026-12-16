import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import ProductDetails from './pages/ProductDetails.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return <><Navbar /><main><Routes><Route path="/" element={<Home />} /><Route path="/product/:id" element={<ProductDetails />} /><Route path="*" element={<Home />} /></Routes></main><Footer /></>;
}