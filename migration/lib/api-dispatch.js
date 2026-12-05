const routeKey='__nemo_dispatch';
const reply=(error,status,headers={})=>Response.json({error},{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff',...headers}});

// Preserve the URL and request stream expected by each existing handler.
export function createAPIDispatcher(group,loaders){
 const modules=new Map();
 return async function dispatch(request,...context){
  const url=new URL(request.url),path=url.pathname.match(/^\/(tools\/)?api\/([a-z-]+)\/?$/);
  const tag=url.searchParams.get(routeKey)?.match(/^(root|tools)\.([a-z-]+)$/);
  const fromPath=path&&Object.hasOwn(loaders,path[2]);
  const endpoint=fromPath?path[2]:tag?.[2];
  if(!endpoint||!Object.hasOwn(loaders,endpoint))return reply('NOT_FOUND',404);
  if(path&&path[2]!==group&&!fromPath)return reply('NOT_FOUND',404);
  const tools=fromPath?!!path[1]:tag?.[1]==='tools';
  url.searchParams.delete(routeKey);
  url.pathname=(tools?'/tools':'')+'/api/'+endpoint;
  if(!modules.has(endpoint))modules.set(endpoint,loaders[endpoint]().catch(error=>{modules.delete(endpoint);throw error;}));
  const handlers=await modules.get(endpoint),handler=handlers[request.method];
  if(typeof handler!=='function'){
   const allow=Object.keys(handlers).filter(x=>/^(GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS)$/.test(x)).sort().join(', ');
   return reply('METHOD_NOT_ALLOWED',405,{Allow:allow});
  }
  return handler(new Request(url,request),...context);
 };
}
