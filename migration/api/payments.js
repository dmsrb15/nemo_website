import{createAPIDispatcher}from'../lib/api-dispatch.js';
const dispatch=createAPIDispatcher('payments',{
 'checkout':()=>import('../lib/api-handlers/checkout.js'),
 'package-checkout':()=>import('../lib/api-handlers/package-checkout.js'),
 'payment-test':()=>import('../lib/api-handlers/payment-test.js'),
 'renewals':()=>import('../lib/api-handlers/renewals.js')
});
export const GET=dispatch;
export const POST=dispatch;
