import Head from 'next/head';
import Link from 'next/link';
import { GetStaticPaths, GetStaticProps } from 'next';
import { Header, Footer, ImageCard } from '../../components/Site';
import { products, photos } from '../../lib/catalog';
export const getStaticPaths: GetStaticPaths = async () => ({
  paths: products.map(p => ({ params: { slug: p.slug } })),
  fallback: false,
});
export const getStaticProps: GetStaticProps = async ({ params }) => ({
  props: { slug: params?.slug },
});
export default function Product({ slug }: { slug: string }) {
  const p = products.find(x => x.slug === slug)!;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://rufesventures.com';
  const image = 'image' in p && typeof p.image === 'string' ? p.image : photos[p.kind];
  const absoluteImage = new URL(image, siteUrl).href;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    description: p.description,
    category: p.category,
    image: absoluteImage,
    url: siteUrl + '/products/' + p.slug + '/',
    seller: { '@type': 'Organization', name: 'RUFES Strategic Ventures' },
  };
  return (
    <>
      <Head>
        <title>{p.name} in Lagos & Warri, Nigeria | RUFES Strategic Ventures</title>
        <link rel="canonical" href={siteUrl + '/products/' + p.slug + '/'} />
        <meta property="og:type" content="product" />
        <meta property="og:title" content={p.name + ' in Lagos and Warri | RUFES'} />
        <meta property="og:description" content={p.description} />
        <meta property="og:image" content={absoluteImage} />
        <meta
          name="description"
          content={
            p.description +
            ' Enquire at RUFES Strategic Ventures, Lagos and Warri, for current availability and pricing.'
          }
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>
      <Header />
      <main className="wrap">
        <div className="crumb">
          <Link href="/">Home</Link> /{' '}
          <Link href="/collections">Collections</Link> / {p.name}
        </div>
        <div className="detailGrid">
          <img src={image} alt={p.name + ' catalogue photograph'} />
          <div>
            <span className="eyebrow">{p.category}</span>
            <h1>{p.name} in Lagos and Warri</h1>
            <p>{p.description}</p>
            <div className="note">
              Catalogue preview: the image is illustrative, not a verified
              photograph of RUFES inventory. Exact specifications and
              stock must be confirmed with the showroom. Request a quotation for pricing.
            </div>
            <p>
              <strong>Quotation:</strong> Available on request
            </p>
            <p>
              <strong>Availability:</strong> Please confirm
            </p>
            <a className="btn" href={'https://wa.me/2348075415120?text='+encodeURIComponent('Hello RUFES, I would like to buy '+p.name+'. '+siteUrl+'/products/'+p.slug+'/')}>Buy on WhatsApp →</a>
          </div>
        </div>
        <section style={{marginTop:35}}><h2>Delivery</h2><p>We deliver nationwide. For physical inspection, visit our Lagos Showroom or Warri Showroom.</p></section>
      </main>
      <Footer />
    </>
  );
}
