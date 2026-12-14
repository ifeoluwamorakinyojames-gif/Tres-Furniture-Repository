import Head from 'next/head';
import FeaturedProducts from '../../components/FeaturedProducts';
import Link from 'next/link';
import { GetStaticPaths, GetStaticProps } from 'next';
import { Header, Footer, ProductCard } from '../../components/Site';
import { categories, products, photos } from '../../lib/catalog';
export const getStaticPaths: GetStaticPaths = async () => ({
  paths: categories.map(c => ({ params: { slug: c.slug } })),
  fallback: false,
});
export const getStaticProps: GetStaticProps = async ({ params }) => ({
  props: { slug: params?.slug },
});
export default function Category({ slug }: { slug: string }) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://rufesventures.com';
  const c = categories.find(x => x.slug === slug)!;
  return (
    <>
      <Head>
        <title>{c.name} in Lagos & Warri, Nigeria | RUFES Strategic Ventures</title>
        <link rel="canonical" href={siteUrl + '/collections/' + c.slug + '/'} />
        <meta property="og:title" content={c.name + ' in Lagos and Warri | RUFES Strategic Ventures'} />
        <meta property="og:description" content={c.description + '. Explore RUFES catalogue and enquire about current products in Lagos and Warri.'} />
        <meta
          name="description"
          content={
            'Explore ' +
            c.name.toLowerCase() +
            ' in Lagos and Warri, Delta State. Browse RUFES catalogue examples and enquire about current products, prices and availability.'
          }
        />
      </Head>
      <Header />
      <main className="wrap">
        <div className="crumb">
          <Link href="/">Home</Link> /{' '}
          <Link href="/collections">Collections</Link> / {c.name}
        </div>
        <h1>{c.name} in Lagos and Warri</h1>
        <p>
          {c.description}. Explore our selection and contact RUFES Strategic
          Ventures to confirm products currently available at our Lagos headquarters or Airport Road showroom in Effurun.
        </p>
        {slug === 'furniture' ? <div className="categoryGrid">{[
          {name:'Couches',kind:'furniture',id:'couches'},
          {name:'Rugs',kind:'textiles',id:'rugs'},
          {name:'Throw Pillows',kind:'textiles',id:'throw-pillows'},
          {name:'Figurines',kind:'decor',id:'figurines'},
          {name:'Tables and Dining Sets',kind:'furniture',id:'tables-dining'},
          {name:'Chandeliers and Lamps',kind:'lighting',id:'lighting'},
          {name:'Plants and Vases',kind:'flowers',id:'plants-vases'},
          {name:'Mirrors and Picture Frames',kind:'decor',id:'mirrors-frames'},
        ].map(t=><Link className="tile" key={t.id} href={t.kind==='furniture'?'#furniture-products':'/collections/'+t.kind+'/'}><img src={photos[t.kind]} alt={t.name+' collection illustration'} loading="lazy"/><div><strong>{t.name}</strong></div></Link>)}</div>:null}
        {slug==='playground' && <div className="categoryGrid">{[
          {name:'Bouncy Castles',id:'bouncy',product:'castle-bounce-house-with-double-slide'},
          {name:'Swimming Pools',id:'pools',product:''},
          {name:'Daycare Items',id:'daycare',product:''},
          {name:'Play Houses',id:'playhouses',product:'triple-tower-playground-with-swings'},
          {name:'Trampolines',id:'trampolines',product:'round-trampoline-with-enclosure'}
        ].map(t=><Link className="tile" key={t.id} href={'#'+t.id}><img src={products.find(p=>p.slug===t.product)?.image||photos.playground} alt={t.name} loading="lazy"/><div><strong>{t.name}</strong></div></Link>)}</div>}
        {slug==='playground' ? [{id:'bouncy',name:'Bouncy Castles',pattern:'bounce|inflatable castle'},{id:'pools',name:'Swimming Pools',pattern:'swimming pool'},{id:'daycare',name:'Daycare Items',pattern:'daycare|nursery'},{id:'playhouses',name:'Play Houses',pattern:'playground|playhouse|swing|water slide'},{id:'trampolines',name:'Trampolines',pattern:'trampoline'}].map(t=><section key={t.id} id={t.id}><h2>{t.name}</h2><FeaturedProducts category={slug} pattern={t.pattern}/></section>):<div id="furniture-products"><FeaturedProducts category={slug} /></div>}
      </main>
      <Footer />
    </>
  );
}
