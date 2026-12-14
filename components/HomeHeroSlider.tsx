import { useEffect, useState } from 'react';
import Link from 'next/link';
import { photos, products } from '../lib/catalog';
import { useSiteImages } from './useSiteImages';

const photo = (slug: string, kind: string) => products.find(p => p.slug === slug)?.image || photos[kind];
const defaultSlides = [
  { slot:'hero:overview', title:'Your One-Stop Shop for Gym, Furniture & Playground Equipment', image:photos.furniture, href:'/collections', action:'Explore collections' },
  { slot:'hero:commercial-playhouse', title:'Commercial Playhouse', image:photo('triple-tower-playground-with-swings','playground'), href:'/collections/playground', action:'Explore collection' },
  { slot:'hero:swimming-pool', title:'Swimming Pool', image:photo('four-lane-rainbow-water-slide','playground'), href:'/collections/playground', action:'Explore collection' },
  { slot:'hero:bouncing-castles', title:'Bouncing Castles', image:photo('castle-bounce-house-with-double-slide','playground'), href:'/collections/playground', action:'Explore collection' },
  { slot:'category:furniture', title:'Couches', image:photos.furniture, href:'/collections/furniture', action:'Explore collection' },
  { slot:'category:lighting', title:'Lighting & Chandeliers', image:photos.lighting, href:'/collections/lighting', action:'Explore collection' },
  { slot:'category:decor', title:'Figurines', image:photos.decor, href:'/collections/decor', action:'Explore collection' },
  { slot:'hero:treadmill', title:'Treadmill', image:photo('motorised-treadmill-with-display','gym'), href:'/collections/gym', action:'Explore collection' },
  { slot:'hero:pool-table', title:'Pool Table', image:photo('green-felt-pool-table','sports'), href:'/collections/sports', action:'Explore collection' },
  { slot:'hero:bicycles', title:'Bicycles', image:photo('orange-bmx-bicycle','sports'), href:'/collections/sports', action:'Explore collection' },
];

export default function HomeHeroSlider() {
  const [active, setActive] = useState(0);
  const siteImage = useSiteImages();
  const slides = defaultSlides.map(s => ({...s,image:siteImage(s.slot,s.image).src}));
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setActive(current => (current + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  const navigate = (direction: number) => {
    setActive(current => (current + direction + slides.length) % slides.length);
  };

  return (
    <section className="rufesSlider" aria-label="Featured RUFES collections" aria-roledescription="carousel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false); }}>
      {slides.map((slide, index) => (
        <div key={slide.slot} className={'rufesSlide' + (index === active ? ' isActive' : '')} aria-hidden={index !== active} style={{ backgroundImage: 'none', backgroundColor: '#302321' }}>
          {index === active && <div aria-hidden="true" style={{position:'absolute',inset:0,overflow:'hidden',pointerEvents:'none'}}><div style={{position:'absolute',inset:'-24px',backgroundImage:'url("'+slide.image+'")',backgroundSize:'cover',backgroundPosition:'center',filter:'blur(28px)',opacity:.85}}/><div style={{position:'absolute',inset:0,background:'linear-gradient(90deg,rgba(35,22,20,.55),rgba(35,22,20,.08) 65%,rgba(35,22,20,.2))'}}/></div>}
          {index === active && index === 0 && <div style={{position:'absolute',inset:0,display:'grid',gridTemplateColumns:'repeat(3,minmax(0,1fr))',gap:4}}>{[siteImage('category:gym',photo('motorised-treadmill-with-display','gym')).src,siteImage('category:furniture',photos.furniture).src,siteImage('category:playground',photo('triple-tower-playground-with-swings','playground')).src].map((src,i)=><img key={i} src={src} alt={['Gym equipment','Furniture','Playground equipment'][i]} style={{width:'100%',height:'100%',objectFit:'cover',minWidth:0}}/>)}</div>}
          {index === active && index !== 0 && <img className="rufesFitImage" src={slide.image} alt={slide.title} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'contain',objectPosition:'center',pointerEvents:'none'}} />}
          <div className="rufesSlideInner" style={{position:'relative',zIndex:1,textShadow:'0 2px 8px #231614',background:'linear-gradient(90deg,rgba(35,22,20,.78),rgba(35,22,20,.38) 75%,transparent)',borderRadius:8}}> 
            <span className="showcaseKicker">RUFES · LAGOS &amp; WARRI</span>
            {index === 0 ? <h1>{slide.title}</h1> : <h2>{slide.title}</h2>}
            {index === 0 && <p>Explore our Lagos and Warri showrooms.</p>}
            <div className="heroActions">
              <Link className="btn" href={slide.href} tabIndex={index === active ? 0 : -1}>{slide.action} →</Link>
              <Link className="outlineBtn" href="/contact" tabIndex={index === active ? 0 : -1}>Request a quotation</Link>
            </div>
          </div>
        </div>
      ))}
      <div className="rufesSliderControls">
        <button type="button" aria-label="Previous slide" onClick={() => navigate(-1)}>‹</button>
        <div className="rufesSliderDots" aria-label="Select slide">
          {slides.map((slide, index) => Math.abs(index-active)<=2 ? <button key={slide.slot} type="button" aria-label={'Show slide ' + (index + 1) + ': ' + slide.title} aria-current={index === active ? 'true' : undefined} className={index === active ? 'active' : ''} onClick={() => setActive(index)} /> : null)}
        </div>
        <button type="button" aria-label="Next slide" onClick={() => navigate(1)}>›</button>
      </div>
      <button type="button" className="rufesSliderPause" onClick={() => setPaused(value => !value)} aria-label={paused ? 'Resume slideshow' : 'Pause slideshow'}>{paused ? 'Play' : 'Pause'}</button>
    </section>
  );
}
