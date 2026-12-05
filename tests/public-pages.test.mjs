import test from 'node:test';
import assert from 'node:assert/strict';
import {pageMetadata,metadataTags} from '../worker/public-pages.mjs';
test('page sharing follows its current origin and strips tracking queries',()=>{
 const meta=pageMetadata('https://example.test/about.html?utm_source=test','/about.html');
 assert.equal(meta.url,'https://example.test/about');
 assert.equal(meta.image,'https://example.test/assets/social/interior-share-v1.png');
 assert.notEqual(meta.description,pageMetadata('https://example.test/','/').description);
 assert.ok(metadataTags(meta).includes('rel="canonical"'));
});
test('detail sharing uses the published post and escapes markup',()=>{
 const meta=pageMetadata('https://new-domain.test/story.html?article=a&utm_source=test','/story.html',{post:{id:'a',title:'빛 & 색 "이야기"',lead:'<b>공간 이야기</b>',visual:'/media/photo'}});
 assert.equal(meta.url,'https://new-domain.test/story?article=a');assert.equal(meta.description,'공간 이야기');
 assert.equal(meta.image,'https://new-domain.test/media/photo');
 assert.match(metadataTags(meta),/빛 &amp; 색 &quot;이야기&quot;/);
 const missing=metadataTags(pageMetadata('https://example.test/portfolio','/portfolio',{missing:true}));
 assert.match(missing,/noindex/);assert.doesNotMatch(missing,/rel="canonical"/);
});
