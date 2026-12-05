import{createAPIDispatcher}from'../lib/api-dispatch.js';
const dispatch=createAPIDispatcher('community',{
 'reviews':()=>import('../lib/api-handlers/reviews.js'),
 'support':()=>import('../lib/api-handlers/support.js'),
 'roadmap':()=>import('../lib/api-handlers/roadmap.js'),
 'exit-survey':()=>import('../lib/api-handlers/exit-survey.js')
});
export const GET=dispatch;
export const POST=dispatch;
