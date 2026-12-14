import Head from 'next/head';
import Link from 'next/link';
import { Header, Footer } from '../components/Site';
import { products, photos } from '../lib/catalog';
import { services, articles } from '../lib/content';
import HomeHeroSlider from '../components/HomeHeroSlider';
import { useSiteImages } from '../components/useSiteImages';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://rufesventures.com';

const homeTiles = [
  {name:'Couches',kind:'furniture',description:'Sofas and lounge seating'},
  {name:'Tables & Dining Sets',kind:'furniture',description:'Dining and occasional tables',image:'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=900&q=80'},
  {name:'Figurines',kind:'decor',description:'Decorative sculptures and accents'},
  {name:'Lighting & Chandeliers',kind:'lighting',description:'Decorative and statement lighting'},
  {name:'Flowers & Vases',kind:'flowers',description:'Floral arrangements and vases'},
  {name:'Rugs',kind:'textiles',description:'Floor coverings'},
  {name:'Throw Pillows & Blankets',kind:'textiles',description:'Cushions and soft furnishings',image:'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=900&q=80'},
  {name:'Gym Equipment',kind:'gym',description:'Fitness and exercise equipment',product:'motorised-treadmill-with-display'},
  {name:'Playground Equipment',kind:'playground',description:'Indoor and outdoor play equipment',product:'triple-tower-playground-with-swings'},
  {name:'Recreational & Games Equipment',kind:'sports',description:'Sports, bicycles and games',product:'green-felt-pool-table'},
];
const groups = [
  { name: 'Furniture & interiors', text: 'Comfortable living, considered design.', image: photos.furniture, href: '/collections/furniture', tag: 'CURATED LIVING' },
  { name: 'Chandeliers & lighting', text: 'Statement pieces that transform a room.', image: photos.lighting, href: '/collections/lighting', tag: 'LIGHTING EDIT' },
  { name: 'Fitness & recreation', text: 'Explore equipment for active spaces.', image: photos.gym, href: '/collections/gym', tag: 'ACTIVE LIVING' },
];

export default function Home() {
  const siteImage=useSiteImages();
  return <>
    <Head>
      <title>Furniture, Chandeliers, Gym & Playground Equipment in Lagos &amp; Warri | RUFES</title>
      <meta name="description" content="Explore furniture, chandeliers, home décor, gym equipment, playground products, sports and Christmas decorations at RUFES Strategic Ventures in Lagos and Warri." />
      <link rel="canonical" href={siteUrl + '/'} />
      <meta property="og:title" content="RUFES Strategic Ventures | Lifestyle, Home & Recreation" />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={siteUrl + '/resources/RUFES_Strategic_Ventures_Logo.jpg'} />
      <meta property="og:image:alt" content="RUFES Strategic Ventures logo" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context':'https://schema.org', '@type':'Store', name:'RUFES Strategic Ventures', url:siteUrl + '/', description:'Furniture, home décor, lighting, gym and recreational products in Lagos and Warri.', telephone:'+2348075415120', address:{'@type':'PostalAddress',streetAddress:'Shop I265, Road 5, Ikota Shopping Complex',addressLocality:'Lagos',addressRegion:'Lagos',addressCountry:'NG'}, department:{'@type':'Store',name:'RUFES Warri / Effurun Branch',telephone:'+2348075415120',address:{'@type':'PostalAddress',streetAddress:'62 Airport Road, near Ugboroke Junction',addressLocality:'Effurun',addressRegion:'Delta State',addressCountry:'NG'}} }) }} />
    </Head>
    <Header />
    <HomeHeroSlider />
    <div className="promiseBar"><span>Thoughtfully curated collections</span><span>Installation & styling enquiries</span><span>Visit our Lagos &amp; Warri showrooms</span></div>
    <main className="homeMain">
      <section className="wrap">
        <div className="sectionTitle"><div><span className="sectionKicker">EXPLORE RUFES</span><h2>Explore our product collections</h2></div><Link href="/collections">All collections →</Link></div>
        <div className="categoryGrid">{homeTiles.map(c => {
          const direct=products.find(p=>p.slug===c.product)?.image;
          const assigned=siteImage('tile:'+c.name.toLowerCase().replace(/[^a-z0-9]+/g,'-'),c.image||siteImage('category:'+c.kind,photos[c.kind]).src);
          return <Link className="tile" key={c.name} href={'/collections/'+c.kind+'/'}><img src={direct||assigned.src} alt={c.name} loading="lazy"/><div><strong>{c.name}</strong><span className="muted">{c.description}</span></div></Link>;
        })}</div>
      </section>
      <section className="wrap editorialWrap">
        <div className="sectionTitle"><div><span className="sectionKicker">DESIGNED FOR EVERY SPACE</span><h2>Find your inspiration</h2></div></div>
        <div className="editorialGrid">{groups.map(g => <Link className="editorialCard" key={g.name} href={g.href} style={{ backgroundImage: 'linear-gradient(0deg,rgba(23,16,14,.82),transparent 72%),url(' + siteImage('editorial:'+ (g.href.split('/').pop()||'furniture'),g.image).src + ')' }}>
          <div><span>{g.tag}</span><h3>{g.name}</h3><p>{g.text}</p><strong>Explore collection →</strong></div>
        </Link>)}</div>
      </section>
      <section className="widePromo"><div className="widePromoImage" style={{backgroundImage:'url(' + siteImage('promo:lighting',photos.lighting).src + ')'}}/><div className="widePromoCopy"><span className="sectionKicker">THE LIGHTING COLLECTION</span><h2>Make a statement with light.</h2><p>From contemporary chandeliers to warm decorative lighting, explore ideas for memorable interiors.</p><Link className="btn" href="/collections/lighting">Explore lighting →</Link></div></section>
      <section className="wrap">
        <div className="sectionTitle"><div><span className="sectionKicker">MORE THAN A SHOWROOM</span><h2>Our services</h2></div><Link href="/services">All services →</Link></div>
        <div className="serviceGrid">{services.map((s,i)=><Link href={'/services/'+s.slug} key={s.slug} className="serviceTile"><span className="serviceNumber">0{i+1}</span><h3>{s.name}</h3><p>{s.description}</p><strong>Learn more →</strong></Link>)}</div>
      </section>
      <section className="wrap">
        <div className="sectionTitle"><div><span className="sectionKicker">IDEAS & INSPIRATION</span><h2>From the RUFES journal</h2></div><Link href="/blog">All articles →</Link></div>
        <div className="journalGrid">{articles.map(a=><Link className="journalCard" href={'/blog/'+a.slug} key={a.slug}><img src={photos[a.kind] || photos.decor} alt={a.title+' illustrative image'} loading="lazy"/><div><span className="sectionKicker">RUFES GUIDE</span><h3>{a.title}</h3><strong>Read guide →</strong></div></Link>)}</div>
      </section>
      <section className="wrap"><div className="visitBanner"><div><span className="sectionKicker">COME SEE US</span><h2>Visit the RUFES showroom</h2><div><h3>Lagos — Headquarters</h3><p>Shop I265, Road 5, Ikota Shopping Complex, Lagos, Nigeria</p><p><a href="https://www.google.com/maps/search/?api=1&query=Shop%20I265%2C%20Road%205%2C%20Ikota%20Shopping%20Complex%2C%20Lagos%2C%20Nigeria">Get directions</a></p><h3>Warri / Effurun Branch</h3><p>62 Airport Road, Effurun, near Ugboroke Junction, Delta State, Nigeria</p><p><a href="https://www.google.com/maps/search/?api=1&query=62%20Airport%20Road%2C%20Effurun%2C%20near%20Ugboroke%20Junction%2C%20Delta%20State%2C%20Nigeria">Get directions</a></p><p><a href="tel:+2348075415120">Call 08075415120</a> · <a href="https://wa.me/2348075415120">WhatsApp</a></p></div></div><Link className="btn" href="/showroom">Plan your visit →</Link></div></section>
    </main>
    <Footer />
  </>;
}
