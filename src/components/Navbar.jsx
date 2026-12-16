import { ShoppingBag, Search } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
export default function Navbar() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  function submit(e) { e.preventDefault(); navigate('/'); window.dispatchEvent(new CustomEvent('catalog-search', { detail: query })); }
  return <header className="navbar"><div className="nav-inner"><Link to="/" className="brand"><span className="brand-icon"><ShoppingBag size={20}/></span>productly<span className="brand-dot">.</span></Link><form className="nav-search" onSubmit={submit}><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search products..." aria-label="Search products"/><button type="submit">Search</button></form><a className="nav-link" href="#products">Explore</a></div></header>;
}