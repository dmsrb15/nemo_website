const fs=require('fs'),path=require('path'),sharp=require('sharp');
const root=path.resolve(__dirname,'..'),dist=path.join(root,'dist'),assets=path.join(dist,'assets');
const names=['hero','home-3d-v2','office-3d','popup-3d','space-illustrations','space-illustrations-transparent','footer-logo','about-consultation'];
names.push(...fs.readdirSync(path.join(assets,'services')).filter(name=>name.endsWith('.png')).map(name=>'services/'+name.slice(0,-4)));
(async()=>{
 const rows=[];
 for(const name of names){
  const input=path.join(assets,name+'.png'),output=path.join(assets,name+'-20261205.webp');
  await sharp(input).webp({quality:88,alphaQuality:100,effort:6,lossless:name==='footer-logo'}).toFile(output);
  const old=fs.statSync(input).size,next=fs.statSync(output).size;
  rows.push({name,before:old,after:next,saved:Math.round((1-next/old)*100)+'%'});
 }
 for(const width of [768,1280])await sharp(path.join(assets,'hero.png')).resize({width,withoutEnlargement:true}).webp({quality:86,effort:6}).toFile(path.join(assets,`hero-${width}-20261205.webp`));
 function update(file){let text=fs.readFileSync(file,'utf8');
  for(const name of names)text=text.replaceAll(name+'.png',name+'-20261205.webp');
  // Dynamic office/popup templates share the same suffix.
  text=text.replaceAll('-3d.png','-3d-20261205.webp');
  text=text.replace(/<img\b[^>]*>/g,tag=>{
   if(!/decoding=/.test(tag))tag=tag.replace('<img','<img decoding="async"');
   if(/src="assets\/hero-20261205.webp"/.test(tag)&&!tag.includes('srcset='))tag=tag.replace('src="assets/hero-20261205.webp"','src="assets/hero-20261205.webp" srcset="assets/hero-768-20261205.webp 768w, assets/hero-1280-20261205.webp 1280w, assets/hero-20261205.webp 1800w" sizes="100vw"');
   return tag;
  });
  // The company page does not use CMS project data. Services still need it for their galleries.
  if(file.endsWith('.html')&&/data-page="about"/.test(text))text=text.replace(/<script\b[^>]*src="(?:\/api\/public\/content\.js|\/?content\.js)[^\"]*"[^>]*>\s*<\/script>/g,'');
  text=text.replace(/(\b(?:href|src)="[^"?]+\.(?:css|js)\?v=)[^"\s]+/g,'$120261205-performance');
  fs.writeFileSync(file,text);
 }
 for(const folder of [dist,path.join(root,'worker')])for(const name of fs.readdirSync(folder))if(/\.(?:html|css|js|mjs)$/.test(name))update(path.join(folder,name));
 console.log(JSON.stringify({images:rows,totalBefore:rows.reduce((s,x)=>s+x.before,0),totalAfter:rows.reduce((s,x)=>s+x.after,0)},null,2));
})().catch(error=>{console.error(error);process.exitCode=1;});
