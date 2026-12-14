import { categories, products, photos } from '../../lib/catalog';
import { SeoEnv, escapeHtml as e } from '../_seo';
export const onRequestGet: PagesFunction<SeoEnv> = async ctx => {
 const category=categories.find(c=>c.slug===String(ctx.params.slug));
 if(!category)return ctx.next();
 const response=await ctx.next();
 if(!response.ok||!response.headers.get('Content-Type')?.includes('text/html'))return response;
 try {
 const rows=await ctx.env.DB.prepare('SELECT slug,name,category,description,image_key,image_alt,published FROM products ORDER BY sort_order,updated_at DESC').all<{slug:string;name:string;category:string;description:string;image_key:string|null;image_alt:string;published:number}>();
 const all=rows.results||[];
 const normalize=(s:string)=>s.toLowerCase().trim().replace(/artifac$/,'artifacts');
 const live=all.filter(p=>!products.some(x=>x.image&&x.slug===p.slug)).filter(p=>p.published===1&&(normalize(p.category)===normalize(category.name)||normalize(p.category)===category.slug));
 const card=(p:{slug:string;name:string;category:string;description:string},image:string,alt:string)=>'<article class="product"><a href="/products/'+encodeURIComponent(p.slug)+'/"><img loading="lazy" src="'+e(image)+'" alt="'+e(alt)+'"></a><div class="details"><span class="muted">'+e(p.category)+'</span><h3>'+e(p.name)+'</h3><p class="muted">'+e(p.description)+'</p><a href="/products/'+encodeURIComponent(p.slug)+'/">View product details →</a></div></article>';
 const cards=live.map(p=>card(p,p.image_key?'/api/media/'+encodeURIComponent(p.image_key):photos[category.slug],p.image_alt||p.name)).concat(products.filter(p=>p.kind===category.slug&&(!!p.image||!all.some(x=>x.slug===p.slug))).map(p=>card(p,p.image||photos[p.kind],p.name))).join('');
 // Keep Next hydration intact: provide a server-rendered catalogue for browsers without JS and crawlers, outside the React root.
 return new HTMLRewriter().on('main.wrap',{element(el){el.prepend('<noscript><div class="grid">'+cards+'</div></noscript>',{html:true});}}).transform(response);
 } catch {return response;}
};
