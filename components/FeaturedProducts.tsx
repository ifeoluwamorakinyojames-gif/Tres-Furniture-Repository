import { useEffect, useState } from 'react';
import Link from 'next/link';
import { products, photos, categories } from '../lib/catalog';
import { ProductCard } from './Site';
type LiveProduct={id:string;slug:string;name:string;category:string;description:string;image_key:string|null;image_alt:string};
const normalize=(s:string)=>s.toLowerCase().trim().replace(/artifac$/,'artifacts');
export default function FeaturedProducts({category}:{category?:string}={}) {
 const [live,setLive]=useState<LiveProduct[]>([]);
 const [hidden,setHidden]=useState<string[]>([]);
 const [error,setError]=useState(false);
 useEffect(()=>{let cancelled=false;fetch('/api/content').then(r=>{if(!r.ok)throw Error('Catalogue unavailable');return r.json()}).then(data=>{if(!cancelled){setLive(data.products||[]);setHidden(data.hiddenSlugs||[]);}}).catch(()=>{if(!cancelled)setError(true)});return()=>{cancelled=true}},[]);
 const name=categories.find(c=>c.slug===category)?.name;
 const current=live.filter(p=>!products.some(x=>x.image&&x.slug===p.slug)).filter(p=>!category||normalize(p.category)===normalize(name||category)||normalize(p.category)===category);
 const staticItems=products.filter(p=>(!category||p.kind===category)&&(!!p.image||(!live.some(l=>l.slug===p.slug)&&!hidden.includes(p.slug))));
 return <>{error&&<p role="status">Live catalogue temporarily unavailable. Please contact the showroom for current selections.</p>}<div className="grid">{current.map(p=><article className="product" key={p.slug}><Link href={'/products/'+p.slug+'/'}><img loading="lazy" src={p.image_key?'/api/media/'+encodeURIComponent(p.image_key):photos.decor} alt={p.image_alt||p.name}/></Link><div className="details"><span className="muted">{p.category}</span><h3>{p.name}</h3><p className="muted">{p.description}</p><Link href={'/products/'+p.slug+'/'}>View product details →</Link></div></article>)}{staticItems.map(p=><ProductCard key={p.slug} p={p}/>)}</div>{!current.length&&!staticItems.length&&<p>Contact the showroom for current products in this collection.</p>}</>;
}
