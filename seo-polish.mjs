import{readFileSync,writeFileSync,readdirSync}from'node:fs';
const files=readdirSync('.').filter(f=>f.endsWith('.html'));
const dims={
  '/assets/images/daya-logo-horizontal.svg':['1344','432'],
  '/assets/images/daya/hero-kitchen.webp':['1536','1024'],
  '/assets/images/daya/recurring-living-room.webp':['1448','1086'],
  '/assets/images/daya/deep-cleaning-room.webp':['1448','1086'],
  '/assets/images/daya/move-cleaning-home.webp':['1448','1086'],
  '/assets/images/daya/post-construction.webp':['1448','1086'],
  '/assets/images/daya/bathroom.webp':['1086','1448'],
  '/assets/images/daya/og-image.webp':['1200','630']
};
for(const file of files){let t=readFileSync(file,'utf8');
 t=t.replace(/<meta name="robots" content="index,follow">/g,'<meta name="robots" content="index,follow,max-image-preview:large">');
 if(!t.includes('<meta name="author"'))t=t.replace('</title>','</title><meta name="author" content="Daya Home Cleaning">');
 if(t.includes('property="og:image"')&&!t.includes('property="og:image:width"'))t=t.replace(/(<meta property="og:image" content="[^"]+">)/,'$1<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">');
 if(!t.includes('name="twitter:card"')){const title=(t.match(/<title>(.*?)<\/title>/s)||[])[1]||'Daya Home Cleaning';const desc=(t.match(/<meta name="description" content="([^"]+)"/)||[])[1]||'';t=t.replace(/(<link rel="icon")/,`<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title.replace(/<[^>]+>/g,'')}"><meta name="twitter:description" content="${desc}"><meta name="twitter:image" content="https://dayahomecleaning.com/assets/images/daya/og-image.webp">$1`)}
 t=t.replace(/<img\s+([^>]*?)src="([^"]+)"([^>]*?)>/g,(all,a,src,b)=>{if(/\bwidth=/.test(all)||!dims[src])return all;const[w,h]=dims[src];return `<img ${a}src="${src}"${b} width="${w}" height="${h}">`});
 writeFileSync(file,t);
}
console.log(`SEO polish applied to ${files.length} HTML pages.`);
