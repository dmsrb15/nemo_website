const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..'),dist=path.join(root,'dist'),scopes=JSON.parse(fs.readFileSync(path.join(root,'service-scope.json'),'utf8'));
const names={residential:'주거 공간',commercial:'상업 공간',office:'사무 공간',popup:'팝업 공간',branding:'브랜딩',styling:'스타일링'};
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
for(const [id,s] of Object.entries(scopes)){
 const file=path.join(dist,id+'.html');let html=fs.readFileSync(file,'utf8');
 const projects=html.match(/<section class="svc-projects\b[\s\S]*?<\/section>/)?.[0]||'';
 html=html.replace(/<section class="svc-projects\b[\s\S]*?<\/section>/,'');
 html=html.replace(/<section class="service-brief\b[\s\S]*?<\/section>/g,'');
 html=html.replace(/<nav class="service-page-guide\b[\s\S]*?<\/nav>/g,'');
 const brief=`<nav class="service-page-guide res-shell" aria-label="${names[id]} 페이지 안내"><a href="#service-fit">이런 분께</a><a href="#service-scope">작업 범위</a><a href="#service-process">진행 과정</a><a href="#service-faq">자주 묻는 질문</a></nav><section class="service-brief res-shell" id="service-fit"><div class="editorial-section-heading"><span class="editorial-kicker">IS THIS FOR YOU?</span><h2>이런 변화를<br>생각하고 있나요?</h2></div><ul class="service-fit-list">${s.audience.map(t=>`<li>${escape(t)}</li>`).join('')}</ul></section><section class="service-brief res-shell" id="service-scope"><div class="editorial-section-heading"><span class="editorial-kicker">SCOPE OF WORK</span><h2>무엇을 함께<br>정리하나요?</h2><p>필요한 작업을 나누고, 진행할 범위를 함께 정해요.</p></div><div class="service-scope-grid">${s.scope.map(([title,copy],i)=>`<article><span class="editorial-index">0${i+1}</span><h3>${escape(title)}</h3><p>${escape(copy)}</p></article>`).join('')}</div><div class="service-scope-note"><h3>진행 전에 확인해요.</h3><p>${escape(s.boundary)}</p></div></section>${projects}`;
 // Replacing the atmospheric statement also places project examples after the actual scope.
 if(/<section class="res-statement\b/.test(html))html=html.replace(/<section class="res-statement\b[\s\S]*?<\/section>/,brief);
 else html=html.replace(/(<figure class="res-hero-image\b[\s\S]*?<\/figure>)/,'$1'+brief);
 html=html.replace(/<section class="res-chapter\b[\s\S]*?<\/section>/,'');
 html=html.replace(/<section class="res-material-section\b[\s\S]*?<\/section>/,'');
 html=html.replace(/<section class="service-preparation\b[\s\S]*?<\/section>/,'');
 const ready=`<section class="service-preparation res-shell"><div class="editorial-section-heading"><span class="editorial-kicker">BEFORE WE TALK</span><h2>상담할 때,<br>이렇게 알려주세요.</h2><p>아직 정하지 못한 항목은 상담하며 함께 정리해도 괜찮아요.</p></div><ul>${s.prepare.map(t=>`<li>${escape(t)}</li>`).join('')}</ul></section>`;
 const faq=`${ready}<section class="res-faq res-shell" id="service-faq"><h2>의뢰 전에<br>궁금한 점을 살펴보세요.</h2><div>${[...s.faq,['비용과 일정은 어떻게 정하나요?','공간의 상태와 면적, 실제 진행할 항목과 필요한 결과물을 확인한 뒤 안내해요. 포함할 작업과 별도로 확인할 비용을 구분하고 일정을 함께 정해요.']].map(([q,a])=>`<details><summary>${escape(q)}<span aria-hidden="true">+</span></summary><p>${escape(a)}</p></details>`).join('')}</div></section>`;
 html=html.replace(/<section class="res-faq\b[\s\S]*?<\/section>/,faq);
 if(!html.includes('id="service-process"'))html=html.replace('<section class="res-process','<section id="service-process" class="res-process');
 const processId=html.match(/<section id="([^"]+)" class="res-process\b/)?.[1];
 if(processId)html=html.replace('href="#service-process"','href="#'+processId+'"');
 if(!html.includes('href="editorial-content.css'))html=html.replace('</head>','<link rel="stylesheet" href="editorial-content.css?v=20261206-content"></head>');
 fs.writeFileSync(file,html.replace(/[ \t]+$/gm,''));
}

const aboutFile=path.join(dist,'about.html');let about=fs.readFileSync(aboutFile,'utf8');
const main=`<main id="page-main" class="company-profile">
 <section class="company-hero editorial-shell"><span class="editorial-kicker">ABOUT NEMO</span><h1>공간을 만들고,<br>일하는 방식을 다듬어요.</h1><p>네모는 인테리어와 설계 도구를 통해<br>공간을 사용하는 일과 만드는 일을 함께 생각해요.</p><nav class="company-jump-links" aria-label="회사소개 페이지 안내"><a href="#company-story">네모의 이야기</a><a href="#company-business">하는 일</a><a href="#company-approach">함께하는 방식</a><a href="#company-contact">문의</a></nav></section>
 <figure class="company-cover editorial-shell"><img src="assets/about-consultation-20261205.webp" width="1254" height="1254" alt="도면과 공간 자료를 함께 살펴보는 상담 장면" fetchpriority="high" decoding="async"><figcaption>필요한 변화를 듣고, 공간과 작업의 흐름을 함께 정리해요.</figcaption></figure>
 <section class="company-section editorial-shell" id="company-story"><span class="editorial-kicker">OUR STORY</span><div class="company-split"><h2>좋은 공간과 도구는,<br>쓰는 사람에서 시작해요.</h2><div><p>집에서는 편안한 생활을, 매장에서는 브랜드의 경험을, 사무실에서는 팀의 일하는 방식을 살펴봐요. 네모의 인테리어는 그 공간에서 무엇을 하고 어떻게 머무는지 듣는 데서 시작해요.</p><p>공간을 만드는 과정에도 반복되는 일이 있어요. NEMO Tools는 SketchUp 확장 프로그램으로 설계 작업의 흐름을 다듬어요. 공간의 쓰임과 만드는 사람의 작업, 두 영역을 같은 시선으로 생각해요.</p></div></div></section>
 <section class="company-section editorial-shell" id="company-business"><span class="editorial-kicker">WHAT WE DO</span><h2>두 가지 일,<br>하나의 세심한 시선.</h2><div class="company-business-grid"><article><span class="company-business-label">NEMO INTERIOR</span><h3>생활과 운영에<br>맞는 공간을 설계해요.</h3><p>주거·상업·사무·팝업 공간과 브랜딩·스타일링을 함께 살펴봐요. 필요한 작업과 예산을 나누고 공간에 맞는 방향을 찾아요.</p><div class="company-service-links">${Object.entries(names).map(([key,name])=>`<a href="${key}.html">${name} ↗</a>`).join('')}</div></article><article id="tools-story"><span class="company-business-label">NEMO TOOLS</span><h3>공간을 만드는 사람의<br>작업을 다듬어요.</h3><p>SketchUp에서 사용하는 확장 프로그램을 만들어요. 반복 작업을 줄이고 설계에 필요한 기능을 더해 작업 흐름을 정리해요.</p><p>제품별 기능과 사용법, 설치·이용 안내는 Tools에서 다뤄요. 인테리어 상담과 제품 문의는 목적에 맞는 창구로 안내해요.</p><a class="company-text-link" href="#company-contact">Tools 문의 창구 보기 ↗</a></article></div></section>
 <section class="company-section editorial-shell" id="company-approach"><span class="editorial-kicker">HOW WE WORK</span><h2>필요를 듣고,<br>선택할 기준을 함께 나눠요.</h2><div class="company-principles"><article><span class="editorial-index">01</span><h3>쓰는 방식을 먼저 들어요.</h3><p>원하는 모습과 지금의 불편함을 듣고, 변화의 우선순위를 정해요. 익숙한 생활과 운영 방식도 함께 살펴봐요.</p></article><article><span class="editorial-index">02</span><h3>진행할 항목을 구분해요.</h3><p>공간에서는 공사·자재·가구의 범위를, 도구에서는 필요한 기능과 사용 환경을 확인해요. 무엇을 선택하는지 이해할 수 있게 설명해요.</p></article><article><span class="editorial-index">03</span><h3>사용하는 과정까지 살펴요.</h3><p>완성 후 공간을 사용하는 일과 도구를 쓰는 흐름을 생각해요. 문의가 생기면 상황과 진행 내용을 확인해 필요한 안내를 이어가요.</p></article></div></section>
 <section class="company-section editorial-shell company-estimate"><span class="editorial-kicker">INTERIOR WITH NEMO</span><div class="company-split"><h2>견적은 항목과 조건을<br>함께 살펴봐요.</h2><div><p>공간의 상태와 필요한 작업, 선택한 자재에 따라 비용이 달라져요. 상담에서 진행 범위를 정리하고, 현장 조건을 확인하며 견적 항목을 구체화해요.</p><dl><div><dt>작업 범위</dt><dd>공사·가구·스타일링 등 진행할 항목과 담당을 나눠요.</dd></div><div><dt>자재와 수량</dt><dd>소재와 사양, 면적·수량 등 산정 조건을 살펴봐요.</dd></div><div><dt>변경 사항</dt><dd>범위나 자재가 바뀌면 달라지는 비용과 일정을 함께 확인해요.</dd></div></dl><a class="company-text-link" href="portfolios.html">공간 이야기 살펴보기 ↗</a></div></div></section>
 <section class="company-section editorial-shell" id="company-contact"><span class="editorial-kicker">CONTACT NEMO</span><h2>어떤 이야기를<br>나누고 싶나요?</h2><div class="company-contact-grid"><article><h3>인테리어 상담</h3><p>공간과 예산, 원하는 변화부터 알려주세요.</p><a class="button yellow" href="inquiry.html">공간 상담 신청하기 ↗</a><a class="company-email" href="mailto:nemo_interior_@naver.com">nemo_interior_@naver.com</a></article><article><h3>Tools 기능·이용 문의</h3><p>사용하는 제품과 버전, 궁금한 내용을 알려주세요.</p><a class="button pale" href="mailto:nemo.rnd99@gmail.com">Tools 이메일 문의 ↗</a><a class="company-email" href="mailto:nemo.rnd99@gmail.com">nemo.rnd99@gmail.com</a></article></div><p class="company-location">네모 · 경기도 성남시 수정구 산성대로283번길 6-17, 2층 2115호<br><a href="tel:01026346834">010-2634-6834</a></p></section>
</main>`;
about=about.replace(/<main id="page-main"[\s\S]*?<\/main>/,main).replace(/<script\b[^>]*src="about\.js[^\"]*"[^>]*><\/script>/g,'');
about=about.replace(/<link\b[^>]*href="\/?(?:themes\/)?(?:about|service-pages)\.css[^\"]*"[^>]*>/g,'');
about=about.replace(/(<meta name="description" content=")[^"]*/, '$1네모의 인테리어와 NEMO Tools. 공간을 사용하는 일과 만드는 일을 함께 생각해요.');
if(!about.includes('editorial-content.css'))about=about.replace('</head>','<link rel="stylesheet" href="editorial-content.css?v=20261206-content"></head>');
fs.writeFileSync(aboutFile,about);
console.log('Updated company profile and six service scopes.');
