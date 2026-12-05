const pages={
 '/': ['NEMO Interior — 가능성을 담다, 공간을 바꾸다','취향과 쓰임을 듣고 공간의 변화를 함께해요. 주거·상업·사무·팝업 공간과 브랜딩·스타일링을 살펴보세요.'],
 '/about':['회사소개 — NEMO Interior','취향과 쓰임을 함께 생각하는 인테리어 스튜디오 네모의 이야기와 일하는 방식을 소개해요.'],
 '/residential':['주거 공간 — NEMO Interior','생활에 맞는 동선과 수납, 취향을 담는 주거 공간. 전체·부분 공사와 스타일링의 범위를 함께 정리해요.'],
 '/commercial':['상업 공간 — NEMO Interior','브랜드의 첫인상과 운영 동선을 연결해요. 매장 오픈과 리뉴얼의 작업 범위를 살펴보세요.'],
 '/office':['사무 공간 — NEMO Interior','팀의 업무 방식에 맞춰 좌석·회의·협업·휴식 공간을 계획해요. 이전과 공사의 조건을 함께 살펴봐요.'],
 '/popup':['팝업 공간 — NEMO Interior','전시·체험·판매의 흐름과 현장 조건을 함께 생각해요. 팝업의 디자인·설치·철거 범위를 확인해보세요.'],
 '/branding':['브랜딩 — NEMO Interior','브랜드의 방향을 색·소재·공간의 디테일로 연결해요. 필요한 디자인 결과물과 제작 범위를 함께 정해요.'],
 '/styling':['스타일링 — NEMO Interior','기존 가구와 좋아하는 분위기부터 살펴봐요. 가구·조명·패브릭·소품의 선택과 배치를 함께 정리해요.'],
 '/portfolios':['포트폴리오 — NEMO Interior','주거·상업·사무·팝업과 브랜딩·스타일링. 네모의 다양한 공간 이야기를 찾아보세요.'],
 '/newsroom':['뉴스룸 — NEMO Interior','공간을 바꾸는 생각과 소재·동선·스타일링 이야기를 네모의 뉴스룸에서 만나보세요.'],
 '/inquiry':['상담 신청 — NEMO Interior','의뢰인님의 공간과 예산, 원하는 변화를 알려주세요. 필요한 공사와 스타일링·브랜딩 범위를 함께 정리해요.']
};
export const pagePath=path=>path==='/index.html'||path==='/index'?'/' : path.replace(/\.html$/,'');
export const detailType=path=>pagePath(path)==='/portfolio'?'portfolio':pagePath(path)==='/story'?'news':null;
const plain=value=>String(value||'').replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim();
export function pageMetadata(requestURL,path,{post,missing=false}={}){
 const base=pagePath(path),type=detailType(path),entry=pages[base];if(!type&&!entry)return null;
 const url=new URL(base,requestURL);let image='/assets/social/interior-share-v1.png';
 let title=entry?.[0],description=entry?.[1];
 if(type){
  if(missing){title='찾는 글이 없어요 — NEMO Interior';description='글이 이동되었거나 현재 공개되지 않았어요. 전체 목록에서 다른 이야기를 살펴보세요.';}
  else if(post){title=plain(post.title)+' — NEMO Interior';description=plain(post.lead||post.intro||post.title).slice(0,180);url.searchParams.set(type==='portfolio'?'project':'article',post.id);
   if(post.visual?.startsWith('/media/'))image=post.visual;
   else if(post.visual==='photo')image='/assets/hero-20261205.webp';
   else if(['office','popup'].includes(post.visual))image='/assets/'+post.visual+'-3d-20261205.webp';
   else if(post.visual==='a-home')image='/assets/home-3d-v2-20261205.webp';
  }
 }
 return {title,description,url:url.href,image:new URL(image,requestURL).href,type:type&&!missing?'article':'website',missing};
}
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function metadataTags(meta){
 const tags=[['name','description',meta.description],['property','og:title',meta.title],['property','og:description',meta.description],['property','og:type',meta.type],['property','og:url',meta.url],['property','og:image',meta.image],['property','og:image:alt',meta.title],['property','og:site_name','NEMO Interior'],['property','og:locale','ko_KR'],['name','twitter:card','summary_large_image'],['name','twitter:title',meta.title],['name','twitter:description',meta.description],['name','twitter:image',meta.image]];
 return tags.map(([attr,key,value])=>'<meta '+attr+'="'+key+'" content="'+escape(value)+'">').join('')+(meta.missing?'<meta name="robots" content="noindex">':'<link rel="canonical" href="'+escape(meta.url)+'">');
}
