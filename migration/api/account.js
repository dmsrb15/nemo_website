import{createAPIDispatcher}from'../lib/api-dispatch.js';
const dispatch=createAPIDispatcher('account',{
 'auth':()=>import('../lib/api-handlers/auth.js'),
 'member':()=>import('../lib/api-handlers/member.js')
});
export const GET=dispatch;
export const POST=dispatch;
