const fs=require('fs'),path=require('path');const root=path.resolve(__dirname,'..'),dist=path.join(root,'dist');
const captions=/<span\b[^>]*class="(?:[^"]*\s)?(?:eyebrow|page-eyebrow|editorial-kicker|shared-eyebrow|about-kicker|small-label|company-business-label)(?:\s[^"]*)?"[^>]*>[\s\S]*?<\/span>/g;
for(const folder of [dist,path.join(root,'scripts')])for(const name of fs.readdirSync(folder))if(/\.(html|cjs)$/.test(name)&&name!=='clean-public-captions.cjs'){
 const file=path.join(folder,name);let source=fs.readFileSync(file,'utf8');source=source.replace(captions,'');fs.writeFileSync(file,source);
}
const shared=path.join(dist,'shared.js');let js=fs.readFileSync(shared,'utf8').replace(captions,'').replace(/eyebrow:'[^']*',/g,'').replace("dialog.querySelector('.shared-eyebrow').textContent=p.eyebrow;",'');fs.writeFileSync(shared,js);
const landing=path.join(dist,'landing-public.js');js=fs.readFileSync(landing,'utf8').replace("document.querySelector('.reviews-heading .eyebrow').textContent=config.reviewEyebrow;",'');fs.writeFileSync(landing,js);
const cms=path.join(dist,'cms-render.js');js=fs.readFileSync(cms,'utf8').replace('<span class="cms-meta">NEMO DESIGN NOTE</span>','');fs.writeFileSync(cms,js);
console.log('Removed decorative captions from public pages, dialogs and generation templates.');
