import pages from '../lib/interior-public-pages.json' with {type:'json'};
export function GET(request){
 const url=new URL(request.url),type=url.searchParams.get('type')==='news'?'news':'portfolio',key=type==='news'?'article':'project',pool=pages[type];
 const id=url.searchParams.has(key)?url.searchParams.get(key):Object.keys(pool)[0];
 let html=Object.hasOwn(pool,id)?pool[id]:null,status=200;
 if(!html){status=404;html=Object.values(pool)[0].replace(/<main\b[\s\S]*?<\/main>/,'<main class="page-wrap"><div class="portfolio-empty"><h1>찾는 글이 없어요.</h1><p>글이 이동되었거나 현재 공개되지 않았어요.</p><a class="button yellow" href="/interior/'+(type==='news'?'newsroom':'portfolios')+'.html">전체 목록 보기 ↗</a></div></main>').replace(/<title>[\s\S]*?<\/title>/,'<title>찾는 글이 없어요 — NEMO Interior</title>').replace(/<link[^>]*rel="canonical"[^>]*>/g,'').replace('</head>','<meta name="robots" content="noindex"></head>');}
 const headers={'Content-Type':'text/html; charset=utf-8','Cache-Control':'public, max-age=0, must-revalidate','X-Content-Type-Options':'nosniff'};if(status===404)headers['X-Robots-Tag']='noindex';
 return new Response(html,{status,headers});
}
