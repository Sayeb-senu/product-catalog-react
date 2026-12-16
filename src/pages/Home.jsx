import { useEffect, useMemo, useState } from 'react';
import { AlertCircle, PackageSearch } from 'lucide-react';
import Hero from '../components/Hero.jsx';
import Filters from '../components/Filters.jsx';
import ProductCard from '../components/ProductCard.jsx';
import Skeleton from '../components/Skeleton.jsx';

export default function Home() {
  const [products,setProducts]=useState([]);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState('');
  const [search,setSearch]=useState('');
  const [category,setCategory]=useState('all');
  const [minPrice,setMinPrice]=useState('');
  const [maxPrice,setMaxPrice]=useState('');
  useEffect(()=>{ const handler=e=>setSearch(e.detail); window.addEventListener('catalog-search',handler); return ()=>window.removeEventListener('catalog-search',handler); },[]);
  useEffect(()=>{ const controller=new AbortController(); async function load(){try{setLoading(true);setError('');const res=await fetch('https://dummyjson.com/products?limit=100',{signal:controller.signal});if(!res.ok)throw new Error('Could not load products. Please try again.');const data=await res.json();setProducts(data.products||[]);}catch(e){if(e.name!=='AbortError')setError(e.message||'Something went wrong.');}finally{if(!controller.signal.aborted)setLoading(false);}}load();return ()=>controller.abort();},[]);
  const categories=useMemo(()=>[...new Set(products.map(p=>p.category).filter(Boolean))].sort(),[products]);
  const filtered=useMemo(()=>products.filter(p=>p.title.toLowerCase().includes(search.trim().toLowerCase())&&(category==='all'||p.category===category)&&(minPrice===''||p.price>=Number(minPrice))&&(maxPrice===''||p.price<=Number(maxPrice))),[products,search,category,minPrice,maxPrice]);
  return <><Hero/><section className="catalog-section" id="products"><div className="container"><Filters {...{search,setSearch,categories,category,setCategory,minPrice,setMinPrice,maxPrice,setMaxPrice}}/>{loading?<Skeleton/>:error?<div className="state-box error"><AlertCircle size={28}/><h3>Something went wrong</h3><p>{error}</p><button className="retry-button" onClick={()=>window.location.reload()}>Try again</button></div>:filtered.length===0?<div className="state-box"><PackageSearch size={34}/><h3>No products found</h3><p>Try changing your search or filters.</p><button className="retry-button" onClick={()=>{setSearch('');setCategory('all');setMinPrice('');setMaxPrice('');}}>Clear filters</button></div>:<><div className="results-line"><span>Showing <strong>{filtered.length}</strong> of {products.length} products</span><span>Fresh finds, just for you ✨</span></div><div className="product-grid">{filtered.map(p=><ProductCard key={p.id} product={p}/>)}</div></>}</div></section></>;
}