(() => {
  'use strict';
  const allWorks=window.PORTFOLIO_WORKS||[];
  const categoryOrder={detail:0,event:1,sns:2,visual:3,print:4,offline:5};
  const snsOrder=['pinkHaloTintLaunch','visualAi13','instagramFeed','edinburghCardNews','edinburghEventInfo','kinlochMoodBoard','influencerSponsorship'];
  const works=allWorks.filter(w=>w.type!=='retouch'&&!w.hidden).sort((a,b)=>(categoryOrder[a.type]??99)-(categoryOrder[b.type]??99)||(a.type==='sns'?(snsOrder.indexOf(a.key)<0?99:snsOrder.indexOf(a.key))-(snsOrder.indexOf(b.key)<0?99:snsOrder.indexOf(b.key)):0));
  const byKey=Object.fromEntries(works.map(w=>[w.key,w]));
  const names={toothbrushGlobal:'덴클 글로벌 칫솔 상세페이지',granuleOfficial:'덴클 그래뉼 치약 · 공식몰',granule:'덴클 그래뉼 치약 · 카카오 선물하기',connectKinloch:'커넥트킨록 상세페이지 리뉴얼',edinburghClub:'에든버러클럽 니트웨어 상세페이지',pinkHaloTintLaunch:'뷰티 브랜드 제품 런칭 키비주얼',visualAi13:'수분 앰플 디지털 광고',instagramFeed:'덴클 인스타그램 피드',kinlochMoodBoard:'커넥트킨록 브랜드 무드보드',edinburghCardNews:'에든버러클럽 겨울 오피스룩',edinburghEventInfo:'에든버러클럽 클리어런스세일 카드뉴스',influencerSponsorship:'인플루언서 스타일링 콘텐츠',summerBanner:'에든버러클럽 여름 프로모션',seasonOffBanner:'에든버러클럽 시즌오프 배너',chuseokBigSale:'킨록 추석 빅세일 배너',summerEvent:'덴클 여름 프로모션 페이지',birthdayEvent:'덴클 10주년 프로모션',brochureGranule:'덴클 특허 기술 브로슈어',brochureToothbrush:'덴클 칫솔 브로슈어',productIntro:'덴클 그래뉼 제품소개서',edinburghCompanyDeck:'에든버러클럽 브랜드 소개서',connectKinlochProposal:'커넥트킨록 사업제안서'};
  const typeNames={detail:'상세페이지',sns:'SNS',event:'프로모션',visual:'AI 이미지 생성',print:'인쇄물',offline:'오프라인'};
  const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const plain=value=>String(value??'').replace(/<[^>]*>/g,'');
  const title=w=>names[w.key]||w.title;

  const groups = {
    detail: 'web', sns: 'content', event: 'content', visual: 'ai',
    offline: 'offline', print: 'offline', operations: 'operations',
  };
  const fashionKeys = new Set([
    'corduroyRenewal', 'connectKinloch', 'edinburghClub', 'fashionContent', 'edinburghCardNews',
    'edinburghEventInfo', 'kinlochMoodBoard', 'influencerSponsorship', 'summerBanner',
    'seasonOffBanner', 'chuseokBigSale', 'edinburghCompanyDeck', 'andarFestival',
    'connectKinlochProposal', 'visualAi01', 'visualAi02', 'visualAi03',
    'visualAi04', 'visualAi05', 'visualAi06', 'designRequestWorkflow',
  ]);
  const beautyKeys = new Set([
    'pinkHaloTintLaunch', 'visualAi13', 'visualAi11', 'visualAi12', 'visualAi14', 'visualAi15',
  ]);
  const sectorNames = { fashion: '패션', beauty: '뷰티', lifestyle: '라이프스타일' };
  const channelTitle = '하나의 제품, 두 가지 상세페이지';
  const corduroyTitle = document.getElementById('corduroy-case-title').textContent;
  document.querySelector('[data-channel-title]').textContent = channelTitle;
  document.querySelector('[data-host-title]').textContent = byKey.hostPanel.title;
  const caseStudies = [
    { key: 'corduroyRenewal', type: 'detail', title: corduroyTitle, image: 'assets/corduroy-page-board-after.jpg' },
    { ...byKey.edinburghCardNews, key: 'fashionContent', title: '에든버러클럽 SNS·시즌 프로모션' },
    { ...byKey.granuleOfficial, key: 'channel', title: channelTitle },
  ];
  const highlights = [
    'corduroyRenewal', 'channel', 'fashionContent', 'pinkHaloTintLaunch',
    'visualAi01', 'connectKinloch', 'andarFestival', 'wadizFunding', 'denclePackage', 'dencleAds',
  ];
  const catalog = [...works, ...caseStudies];
  const workflowCase = {
    key: 'designRequestWorkflow',
    type: 'operations',
    title: '디자인 요청 및 진행 관리 체계 구축',
    image: 'assets/design-request-workflow.png',
  };
  const catalogByKey = Object.fromEntries([...catalog, workflowCase].map(work => [work.key, work]));
  const grid = document.getElementById('archive-grid');
  const workCount = document.getElementById('work-count');
  let selectedGroup = 'all';
  let selectedSector = 'all';

  // GA4's automatic page views are kept separate from portfolio interactions.
  function trackPortfolio(eventName, details = {}) {
    if (typeof window.gtag !== 'function') return;
    window.gtag('event', eventName, {
      page_title: document.title,
      ...details,
    });
  }

  function sectorOf(work) {
    if (fashionKeys.has(work.key)) return 'fashion';
    if (beautyKeys.has(work.key)) return 'beauty';
    return 'lifestyle';
  }

  function workCaption(work) {
    if (work.key === 'corduroyRenewal') return '상세페이지 리뉴얼 · 무신사 주문 건수 530% 증가';
    if (work.key === 'connectKinloch') return '상세페이지 · 기획·카피·디자인 100%';
    if (work.key === 'fashionContent') return 'SNS 콘텐츠 · 공식몰 시즌 프로모션';
    if (work.key === 'channel') return '공식몰·카카오 선물하기 비교';
    if (work.key === 'dencleAds') return '디지털 광고 배너 · Instagram / 모비온 · ' + work.contribution;
    if (work.key === 'wadizFunding') return '펀딩 프로모션 · ' + work.contribution;
    if (work.key === 'birthdayEvent' || work.key === 'summerEvent') return '프로모션 · ' + work.contribution;
    if (work.key === 'pinkHaloTintLaunch') return '런칭 키비주얼 · 개인 프로젝트';
    if (work.type === 'visual') return 'AI 비주얼' + (work.personal ? ' · 개인 프로젝트' : '');
    return (work.category || typeNames[work.type]) + (work.personal ? ' · 개인 프로젝트' : '');
  }

  function renderArchive() {
    const ordered = [
      ...highlights.map(key => catalogByKey[key]),
      ...catalog.filter(work => !highlights.includes(work.key)),
    ];
    const visible = ordered.filter(work => {
      const matchesGroup = selectedGroup === 'all' || groups[work.type] === selectedGroup ||
        (selectedGroup === 'ai' && ['pinkHaloTintLaunch','visualAi13'].includes(work.key));
      return matchesGroup && (selectedSector === 'all' || sectorOf(work) === selectedSector);
    });
    grid.innerHTML = visible.map((work, index) => {
      const heading = work.key === 'pinkHaloTintLaunch' ? 'Pink Halo 틴트 런칭 비주얼' : title(work);
      return `<a class="work-card" href="#project/${esc(work.key)}">
        <div class="work-thumb">${work.key === 'toothbrushGlobal' ? projectArtwork(work.image, '') : work.key === 'andarFestival' ? andarThumbnail(work) : `<img src="${esc(work.image)}" alt="" loading="${index < 4 ? 'eager' : 'lazy'}" decoding="async">`}</div>
        <h2>${esc(heading)} <span aria-hidden="true">↗</span></h2>
        <p>${esc(sectorNames[sectorOf(work)])} · ${esc(workCaption(work))}</p>
      </a>`;
    }).join('') || '<p class="work-empty">이 조건에 해당하는 작업이 없어요. 다른 분야나 작업 종류를 선택해 주세요.</p>';
    workCount.textContent = visible.length + '개 작업';
  }

  for (const [selector, choose] of [
    ['filter', value => { selectedGroup = value; }],
    ['sector', value => { selectedSector = value; }],
  ]) {
    const buttons = [...document.querySelectorAll('[data-' + selector + ']')];
    for (const button of buttons) {
      button.addEventListener('click', () => {
        const changed = button.getAttribute('aria-pressed') !== 'true';
        choose(button.dataset[selector]);
        for (const peer of buttons) peer.setAttribute('aria-pressed', String(peer === button));
        renderArchive();
        if (changed) {
          trackPortfolio('portfolio_filter_select', {
            content_group: 'Work',
            work_category: selectedGroup,
            work_sector: selectedSector,
          });
        }
      });
    }
  }
  renderArchive();
  const dialog=document.getElementById('project-dialog'),content=document.getElementById('project-content');
  const viewer=document.getElementById('image-viewer'),viewerImage=document.getElementById('viewer-image'),zoomButton=document.getElementById('zoom-image');
  let imageTrigger=null;
  document.addEventListener('click', event => {
    const link = event.target.closest('a[data-enlarge]');
    if (!link) return;
    event.preventDefault();
    imageTrigger = link;
    const photoCredit = link.closest('[data-photo-credit]')?.dataset.photoCredit;
    const sourceLabel = document.getElementById('viewer-photo-source');
    sourceLabel.textContent = photoCredit ? '이미지 출처 : @' + photoCredit : '';
    sourceLabel.hidden = !photoCredit;
    const reordered = [byKey.granule, byKey.toothbrushGlobal].find(work => link.href === new URL(work.image, document.baseURI).href);
    viewer.classList.toggle('has-reordered-artwork', Boolean(reordered));
    viewerImage.hidden = Boolean(reordered);
    if (reordered) {
      viewerImage.insertAdjacentHTML('afterend', projectArtwork(reordered.image, reordered.alt));
    } else {
      viewerImage.src = link.href;
      viewerImage.alt = (link.querySelector('img') || link.closest('.host-art, .package-art, .ad-artwork, .study-panel, .detail-section')?.querySelector('img'))?.alt || '작업 이미지';
    }
    viewer.classList.remove('is-zoomed');
    zoomButton.textContent = '더 확대';
    zoomButton.setAttribute('aria-pressed','false');
    document.body.classList.add('modal-open');
    viewer.showModal();
    viewer.scrollTop = 0;
    viewer.querySelector('.image-viewer-canvas').scrollTo(0,0);
    if (dialog.open && activeHash.startsWith('#project/')) {
      const key = activeHash.slice('#project/'.length);
      trackPortfolio('portfolio_image_view', {
        content_group: 'Projects',
        project_id: key,
        project_name: title(catalogByKey[key]),
      });
    }
  });
  document.getElementById('close-image').addEventListener('click',()=>viewer.close());
  document.getElementById('back-image').addEventListener('click',()=>viewer.close());
  viewer.addEventListener('cancel',e=>{e.preventDefault();viewer.close();});
  viewer.addEventListener('close',()=>{viewerImage.removeAttribute('src');viewer.querySelector('.reordered-artwork')?.remove();if(!dialog.open)document.body.classList.remove('modal-open');imageTrigger?.focus({preventScroll:true});});
  zoomButton.addEventListener('click',()=>{const zoomed=viewer.classList.toggle('is-zoomed');zoomButton.textContent=zoomed?'화면에 맞추기':'더 확대';zoomButton.setAttribute('aria-pressed',String(zoomed));});
  function projectArtwork(src, alt) {
    if (src === byKey.toothbrushGlobal.image) {
      const description = alt ? `role="img" aria-label="${esc(alt)}"` : 'aria-hidden="true"';
      return `<div class="reordered-artwork toothbrush-artwork" ${description}>
        <span class="toothbrush-page toothbrush-page-product" aria-hidden="true"></span>
        <span class="toothbrush-page toothbrush-page-brand" aria-hidden="true"></span>
        <span class="toothbrush-page toothbrush-page-safety" aria-hidden="true"></span>
        <span class="toothbrush-page toothbrush-page-bristles" aria-hidden="true"></span>
      </div>`;
    }
    if (src === byKey.granule.image) {
      return `<div class="reordered-artwork kakao-artwork" role="img" aria-label="${esc(alt)}">
        <span class="kakao-slice kakao-slice-styling artwork-slice" aria-hidden="true"></span>
        <span class="kakao-slice kakao-slice-ingredients artwork-slice" aria-hidden="true"></span>
        <span class="kakao-slice kakao-slice-features artwork-slice" aria-hidden="true"></span>
      </div>`;
    }
    return `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy">`;
  }
  const image=(src,alt,caption='')=>`<div class="large-work">${projectArtwork(src,alt)}</div><p class="image-caption">${esc(caption)} <a href="${esc(src)}" data-enlarge>이미지 크게 보기 ↗</a></p>`;
  const section=(heading,body)=>`<section class="detail-section"><h2>${esc(heading)}</h2>${body}</section>`;
  const facts=items=>`<dl class="detail-facts">${items.map(([label,value])=>`<div><dt>${esc(label)}</dt><dd>${label==='기여도'?`<strong>${esc(value)}</strong>`:esc(value)}</dd></div>`).join('')}</dl>`;
  const detailCopy=value=>esc(plain(value))
    .replace(/(확인할|살펴볼|파악할|이해할|읽을|비교할|선택할|볼|할) 수(?=\s|[.,]|$)/g,'$1&nbsp;수')
    .replace(/\n/g,'<br>');
  const head=(category,heading,summary,periodLabel='')=>`<header class="detail-header"><span class="eyebrow">${esc(category)}</span><h1 id="detail-title" tabindex="-1">${esc(heading)}</h1>${periodLabel?`<p class="project-period">${esc(periodLabel)}</p>`:''}<p>${detailCopy(summary)}</p></header>`;
  const performanceCases = {
    [workflowCase.key]: {
      category: '업무 개선 · 디자인 운영',
      title: workflowCase.title,
      summary: '디자인 요청 누락을 줄이기 위해 요청 사항·일정·완료 여부·파일 경로를 한 곳에서 관리하도록 구성했습니다.',
      metrics: [{ value: '33', unit: '건', label: '디자인 요청 및 완료 이력 관리', basis: '2025.06–2026.02 · 시트 기록 기준' }],
      contribution: '디자인 요청 관리 시트 기획·제작',
      visuals: [
        { label: 'DESIGN REQUEST LOG', sublabel: '실제 요청 내역 일부 · 요청자명·경로 가상 표기', image: workflowCase.image, caption: '실제 요청 내역 일부를 재구성했으며, 요청자명과 사내 파일 경로는 가상 정보로 표기했습니다.', alt: '요청일, 요청자, 업무, 참고 자료, 완료 희망일, 채널, 완료 여부 및 완료 경로를 정리한 익명화 디자인 요청 관리 시트' },
      ],
    },

    corduroyRenewal: {
      category: '패션 · 상세페이지 리뉴얼',
      title: corduroyTitle,
      summary: '재고가 많이 남은 이전 시즌 상품의 재촬영 및 상세페이지 리뉴얼',
      metrics: [{ value: '+530', unit: '%', label: '무신사 주문 건수 증가', basis: '전년 동기 3개월 비교 · MD 집계' }],
      contribution: '재촬영 제안 · 썸네일 교체 · 상세페이지 구성 및 디자인',
      note: '두 비교 기간 모두 별도 광고·프로모션 미진행 · 판매가 차이 미미',
      visuals: [
        { label: 'BEFORE', sublabel: '개선 전', image: 'assets/corduroy-page-board-before.jpg', caption: '색감 차이 · 긴 인트로 · 모호한 선택 옵션', alt: '코듀로이 셋업 기존 상세페이지', state: 'before' },
        { label: 'AFTER', sublabel: '개선 후', image: 'assets/corduroy-page-board-after.jpg', caption: '재촬영 · 선택 옵션 상단 배치 · 정보 순서 통일', alt: '코듀로이 셋업 리뉴얼 상세페이지', state: 'after' },
      ],
    },
    connectKinloch: {
      category: '패션 · 상세페이지 리뉴얼',
      title: names.connectKinloch,
      summary: '상품별로 달랐던 레이아웃과 정보 순서 통일',
      metrics: [{ value: '1,015', unit: '건', label: '멀티 브랜드 상품 상세페이지 전수 검수', basis: '관련 업무 성과' }],
      contribution: byKey.connectKinloch.contribution,
      visuals: [
        { label: 'BEFORE', sublabel: '기존 구성 예시', image: byKey.connectKinloch.beforeImage, caption: '상품마다 차이가 있는 정보 배치', alt: '커넥트킨록 기존 상세페이지 레이아웃 예시', state: 'before' },
        { label: 'AFTER', sublabel: '리뉴얼 구성 예시', image: byKey.connectKinloch.image, caption: '착용 컷 → 소재·디테일 → 사이즈 순으로 정리', alt: '커넥트킨록 리뉴얼 레이아웃 예시', state: 'after' },
      ],
    },
    channel: {
      category: '커머스 · 채널별 디자인',
      title: channelTitle,
      summary: '덴클 그래뉼 치약의 채널별 구매 목적을 반영한 디자인',
      metrics: [{ value: '2', unit: '종', label: '채널별 맞춤 상세페이지 제작' }],
      contribution: byKey.granuleOfficial.contribution,
      visuals: [
        { label: 'OFFICIAL STORE', sublabel: '공식몰', image: byKey.granuleOfficial.image, caption: '처음 접하는 고객을 위한 만족도·성분·기능 중심 구성', alt: '덴클 그래뉼 치약 공식몰 상세페이지' },
        { label: 'KAKAO GIFT', sublabel: '카카오 선물하기', image: byKey.granule.image, caption: '패키지 연출 이미지 상단 배치 · 모바일에 맞춘 정보 압축', alt: '덴클 그래뉼 치약 카카오 선물하기 상세페이지' },
      ],
    },
    hostPanel: {
      category: '오프라인 · 홈쇼핑',
      title: byKey.hostPanel.title,
      summary: '홈쇼핑 실방송 판넬 및 제품 진열 디자인',
      metrics: [
        { value: '10', unit: '회+', label: '연간 시각물 제작 참여' },
        { value: '1', unit: '위', label: '참여 방송 동시간대 시청률' },
        { value: '품절', unit: '', label: '참여 론칭 방송' },
      ],
      contribution: byKey.hostPanel.contribution,
      visuals: [
        { label: 'DESIGN', sublabel: '라이브 판넬', image: 'assets/lotte-panels-all.svg', caption: '방송 판넬 디자인 전체 15종', alt: '롯데홈쇼핑 라이브 판넬 디자인 15종' },
        { label: 'ON AIR', sublabel: '실제 스튜디오', image: 'assets/lotte-studio-close.png', caption: '실제 방송 제품 진열 VMD', alt: '덴클 홈쇼핑 실제 방송 스튜디오 제품 진열' },
      ],
    },
  };

  function performanceStudy(key) {
    const item = performanceCases[key];
    return `<div class="performance-project">
      ${head(item.category, item.title, item.summary)}
      <div class="performance-project-metrics${item.metrics.length > 1 ? ' performance-project-metrics-multiple' : ''}">
        ${item.metrics.map(metric => `<div class="performance-project-metric">
          <strong>${esc(metric.value)}<span>${esc(metric.unit)}</span></strong>
          <div class="performance-metric-copy">
            <h2>${esc(metric.label)}</h2>
            ${metric.basis ? `<p>${esc(metric.basis)}</p>` : ''}
          </div>
        </div>`).join('')}
      </div>
      <div class="performance-project-pair${key === 'corduroyRenewal' ? ' performance-project-pair-corduroy' : item.visuals.length === 1 ? ' performance-project-pair-single' : ''}">
        ${item.visuals.map(visual => `<figure class="performance-project-figure${visual.state ? ' performance-project-' + visual.state : ''}">
          <figcaption><strong>${esc(visual.label)}</strong><span>${esc(visual.sublabel)}</span></figcaption>
          <a class="performance-project-image" href="${esc(visual.image)}" data-enlarge aria-label="${esc(visual.alt)} 크게 보기">
            <div class="performance-project-artwork">${projectArtwork(visual.image, visual.alt)}</div>
            <span class="performance-project-caption"><span>${esc(visual.caption)}</span><span class="performance-project-enlarge">크게 보기 ↗</span></span>
          </a>
        </figure>`).join('')}
      </div>
      <div class="performance-project-meta">
        <p><span>기여도</span> <strong>${esc(item.contribution)}</strong></p>
        ${item.note ? `<p><span>집계 조건</span> ${esc(item.note)}</p>` : ''}
      </div>
    </div>`;
  }

  function channelStudy() {
    const official = byKey.granuleOfficial;
    const gift = byKey.granule;
    const panels = [
      {
        label: '01 / 공식몰',
        heading: '제품을 충분히 살펴보는 구성',
        description: '제품을 처음 접하는 고객이 특징을 파악할 수 있도록 사용 만족도와 성분·원료, 주요 기능을 중심으로 구성했습니다.',
        image: official.image,
        alt: '덴클 공식몰 상세페이지 구성',
      },
      {
        label: '02 / 카카오 선물하기',
        heading: '선물의 매력이 먼저 보이는 구성',
        description: '패키지와 연출 이미지를 상단에 배치하고, 모바일에서 빠르게 읽을 수 있도록 핵심 정보만 간결하게 담았습니다.',
        image: gift.image,
        alt: '덴클 카카오 선물하기 상세페이지 구성',
      },
    ];
    const comparison = panels.map(panel => `<article class="study-panel">
      <span class="eyebrow">${esc(panel.label)}</span>
      <h3>${esc(panel.heading)}</h3>
      <p>${esc(panel.description)}</p>
      ${projectArtwork(panel.image,panel.alt)}
      <p class="image-caption"><a href="${esc(panel.image)}" data-enlarge>이미지 크게 보기 ↗</a></p>
    </article>`).join('');

    return head(
      'COMMERCE / CHANNEL DESIGN · 실무 프로젝트',
      channelTitle,
      '덴클 그래뉼 치약을 공식몰과 카카오 선물하기의 구매 목적에 맞춰 각각 디자인했습니다.'
    ) + facts([
      ['프로젝트', '덴클 그래뉼 치약 상세페이지'],
      ['담당', '정보 구조 · 비주얼 · 레이아웃 디자인'],
      ['기여도', official.contribution],
    ]) + section('채널별 상세페이지 비교', `<div class="study-two">${comparison}</div>`);
  }

  function corduroyStudy() {
    const panels = [
      {
        state: 'after', label: '개선 후',
        alt: '개선 후 상세페이지. 대표 착용 컷과 재킷 선택 옵션이 한 흐름으로 이어지고, 옵션별 착용 컷, 제품 디테일, 사이즈, 모델과 관리 정보를 차례로 배치한 구성.',
      },
      {
        state: 'before', label: '개선 전',
        alt: '개선 전 상세페이지. 긴 브랜드 인트로와 착용 컷 뒤에 재킷 선택 옵션과 상품 정보가 나오고, 제품 디테일, 착용 컷, 사이즈와 관리 정보가 이어지는 구성.',
      },
    ];
    const points = [
      ['실제 색감과 브랜드 무드', '기존 착용 컷은 명암이 강해 코듀로이의 실제 브라운 색감이 잘 드러나지 않았음.',
        '브랜드 무드와 실제 색감이 잘 드러나도록 재촬영을 제안하고, 새 착용 컷으로 썸네일을 교체했습니다.'],
      ['재킷 선택 옵션', '기존 상세페이지는 재킷 두 종류 중 하나를 고르는 세트 구성인지 알기 어려웠음.',
        '재킷 택 1과 공통 팬츠 구성이 바로 보이도록 상세페이지 상단에 두 가지 조합을 나란히 배치했습니다.'],
      ['상품 정보 순서', '인트로가 길어 상품 정보를 확인하기까지 오래 걸렸고, 그 과정에서 이탈 가능성이 높다고 판단했음. 상품마다 레이아웃도 달랐음.',
        '옵션과 기본 정보를 앞에 두고, 착용 컷·디테일·사이즈 순으로 정리했습니다.'],
    ];
    return `<div class="corduroy-study">
      <div class="corduroy-intro">
        ${head('패션 · 웹·상세페이지', corduroyTitle,
          '주문이 적고 재고가 많이 남은 이전 시즌 상품의 재촬영을 제안하고, 썸네일과 상세페이지를 리뉴얼했습니다.')}
      </div>
      <div class="corduroy-result-block">
        <p class="corduroy-result"><strong>530%</strong><span>무신사 주문 건수 증가</span></p>
        <p class="corduroy-basis">전년 동기 대비 · 같은 달 3개월 · MD 집계</p>
        <p class="corduroy-role"><span>기여도</span><strong>재촬영 제안 · 썸네일 교체 · 상세페이지 구성 및 디자인</strong></p>
      </div>
      <div class="corduroy-art">
        <div class="before-after-controls" role="group" aria-label="코듀로이 셋업 개선 전후 비교">
          ${panels.map(({state, label}) => `<button type="button" data-corduroy-state="${state}" aria-pressed="${state === 'after'}" aria-controls="corduroy-${state}">${label}</button>`).join('')}
        </div>
        <p class="corduroy-flow"><strong>선택 옵션 위치</strong><span>인트로 뒤 → 대표 착용 컷 바로 아래</span></p>
        ${panels.map(({state, alt}) => {
          const src = `assets/corduroy-page-board-${state}.jpg`;
          return `<div class="corduroy-sequence" id="corduroy-${state}"${state === 'before' ? ' hidden' : ''}>
            <a class="corduroy-board" href="${src}" data-enlarge>
              <img src="${src}" alt="${esc(alt)}" width="1600" height="1130" decoding="async">
              <span>이미지 크게 보기 ↗</span>
            </a>
          </div>`;
        }).join('')}
      </div>
      <section class="corduroy-notes" aria-labelledby="corduroy-notes-title">
        <h2 id="corduroy-notes-title">개선 포인트</h2>
        <ol>${points.map(([heading, before, change]) => `<li><h3>${esc(heading)}</h3><p>${detailCopy(before)}</p><span class="corduroy-change-arrow" aria-hidden="true">↓</span><p class="corduroy-change"><strong>${detailCopy(change)}</strong></p></li>`).join('')}</ol>
        <section class="corduroy-method" aria-labelledby="corduroy-method-title">
          <h3 id="corduroy-method-title">집계 기준</h3>
          <p>이미지 교체 전후를 전년과 올해의 같은 달 3개월로 맞춰, 무신사 주문 건수 집계를 MD에게 요청했습니다.</p>
          <p>두 기간 모두 별도 프로모션이나 광고를 집행하지 않았고, 판매가 차이도 미미했습니다.</p>
        </section>
      </section>
    </div>`;
  }
  function renewalStudy() {
    const w = byKey.connectKinloch;
    return `<div class="renewal-spread">
      <div class="renewal-copy">
        ${head('패션 · 웹·상세페이지', names.connectKinloch, '착용 컷과 소재 정보가 먼저 읽히도록\n기존 상세페이지의 순서를 재구성했습니다.')}
        ${facts([['기여도', w.contribution]])}
        <section class="renewal-points"><h2>개선 포인트</h2>
          <ul><li>착용 컷으로 제품의 핏을 먼저 소개</li><li>소재와 제품 디테일을 큰 이미지로 배치</li><li>사이즈와 관리 정보를 뒤에 모아 정리</li></ul>
        </section>
      </div>
      <div class="renewal-art">
        <div class="before-after-controls" role="group" aria-label="리뉴얼 전후 선택">
          <button type="button" data-comparison="after" aria-pressed="true">개선 후</button>
          <button type="button" data-comparison="before" aria-pressed="false">개선 전</button>
        </div>
        <div class="large-work"><img id="renewal-image" src="${esc(w.image)}" alt="커넥트킨록 상세페이지 개선 후"></div>
        <p class="image-caption"><a id="renewal-original" href="${esc(w.image)}" data-enlarge>이미지 크게 보기 ↗</a></p>
      </div>
    </div>`;
  }
  function fashionStudy(){return head('FASHION / CONTENT & PROMOTION · 실무 프로젝트','브랜드의 무드를 일상의 콘텐츠로','SNS에서는 스타일링을, 공식몰 배너에서는 할인 정보를 앞세웠습니다. 두 채널에 에든버러클럽의 클래식한 분위기를 이어갔습니다.')+facts([['브랜드','에든버러클럽 / 원풍물산'],['담당','SNS 콘텐츠 · 공식몰 프로모션 배너'],['기여도',byKey.edinburghCardNews.contribution]])+['edinburghCardNews','edinburghEventInfo','summerBanner','seasonOffBanner'].map(key=>{const w=byKey[key];return section(names[key],`<p>${detailCopy(w.summary)}</p>`+image(w.image,w.alt));}).join('');}
  function packageStudy(){
    const w=byKey.denclePackage;
    const photoCredits={'assets/package-family.png':'eira.home_','assets/package-colors.png':'zni_home','assets/package-in-hand.png':'eira.home_'};
    const art=(src,alt,caption='',cls='')=>`<figure class="package-art ${cls}"${photoCredits[src]?` data-photo-credit="${photoCredits[src]}"`:""}><a href="${src}" data-enlarge aria-label="${esc(alt)} 크게 보기"><img src="${src}" alt="${esc(alt)}" loading="lazy">${photoCredits[src]?`<span class="photo-source">이미지 출처 : @${photoCredits[src]}</span>`:""}</a><figcaption>${esc(caption)} <a href="${src}" data-enlarge>크게 보기 ↗</a></figcaption></figure>`;
    return head('OFFLINE / PRODUCT & PACKAGE',w.title,w.summary).replace('class="detail-header"','class="detail-header package-header"')+
      facts([['기여도',w.contribution],['기존 브랜드 자산',w.existingAssets]]).replace('class="detail-facts"','class="detail-facts package-facts"')+
      art(w.image,w.alt,'칫솔 컬러·인쇄 그래픽 / 개별 케이스 / 대용량 단상자','package-cover')+
      section('하나의 브랜드, 이어지는 제품군',`<div class="package-editorial">${art('assets/package-family.png','기존 치약과 칫솔 패키지가 함께 놓인 실제 제품 사진','치약과 파우치 등 함께 연출된 기존 제품 디자인은 브랜드 레퍼런스입니다.')}<div class="package-copy"><span class="eyebrow">BRAND CONTINUITY</span><h3>치약에서 칫솔로 이어지는 인상</h3><p>기존 치약의 크림색 바탕과 블랙 그래픽, 세리프 글자와 장식 요소를 칫솔과 패키지에 연결했습니다.</p><p>같은 요소를 그대로 반복하기보다, 가늘고 긴 개별 케이스와 넓은 단상자의 형태에 맞춰 크기와 배치를 조정했습니다.</p><dl><div><dt>COLOR</dt><dd>차분한 크림색과 블랙의 대비</dd></div><div><dt>GRAPHIC</dt><dd>세리프 글자, 리본과 프레임 장식</dd></div><div><dt>LAYOUT</dt><dd>제품 형태에 따른 정보의 재배치</dd></div></dl></div></div>`)+
      section('칫솔의 컬러와 인쇄 그래픽',`<p>브랜드 고유의 칫솔 형태를 유지하면서 컬러와 손잡이의 인쇄 그래픽을 작업했습니다. 제품명과 기능 문구를 좁은 인쇄 면에 맞게 정리하고, 패키지와 연결되는 타이포그래피를 적용했습니다.</p><div class="package-photo-pair">${art('assets/package-colors.png','네 가지 컬러의 칫솔과 개별 케이스를 함께 배치한 실사','컬러 구성과 패키지의 연결') }${art('assets/package-in-hand.png','칫솔 손잡이 인쇄 그래픽과 케이스 실사','손잡이 인쇄 그래픽 · 실제 제작 모습')}</div>`)+
      section('작은 케이스에서, 대용량 단상자까지',`<p>개별 케이스는 제품명과 장식 그래픽을 길게 이어 배치하고, 측면에는 기능 설명을 정리했습니다. 대용량 단상자는 일러스트와 프레임을 중심에 두고 제품명과 특징을 주변에 구성했습니다.</p><div class="package-face-grid"><div class="package-face"><img src="assets/package-carton-clear.svg" alt="대용량 단상자 전면 그래픽" loading="lazy"></div><div class="package-copy"><span class="eyebrow">PACKAGE GRAPHICS</span><h3>형태는 달라도, 같은 디자인 언어로.</h3><p>개별 케이스에서는 긴 비례를 살리고, 단상자에서는 넓은 전면을 활용해 제품군의 인상을 전달했습니다.</p><p>후면과 측면의 기능 정보는 전면 그래픽과 구분해, 감상하는 면과 정보를 확인하는 면의 역할을 나눴습니다.</p><details class="package-drawings"><summary>패키지 전체 도안 보기 <span>＋</span></summary>${art('assets/package-case-art.png','개별 칫솔 케이스 전체 인쇄 도안','개별 케이스 인쇄 도안')}${art('assets/package-carton-art.png','대용량 단상자 전면 측면 후면 디자인','대용량 단상자 면별 디자인')}</details></div></div>`);
  }
  function hostStudy(){const w=byKey.hostPanel;const art=(src,alt,caption,cls='')=>`<figure class="host-art ${cls}"><a href="${src}" data-enlarge aria-label="${esc(alt)} 크게 보기"><img src="${src}" alt="${esc(alt)}" loading="lazy"></a><figcaption>${esc(caption)} <a href="${src}" data-enlarge>크게 보기 ↗</a></figcaption></figure>`;
    return head('OFFLINE / LIVE COMMERCE · 실무 프로젝트',w.title,w.summary,w.periodLabel)+facts([['시청자','30~50대 주부층을 주요 타깃으로 설정'],['기여도',w.contribution],['관련 경험','연간 10회 이상 홈쇼핑 방송 시각물 제작 참여']])+section('참여 방송 성과', `<p>${esc(w.broadcastResult)}</p>`)+section('방송 중 바로 읽히는 판넬',`<p>쇼호스트 설명 순서에 맞춰 판넬 한 장에 한 가지 정보를 담았습니다.<br>인증·제품 특징·혜택을 나누고, 검사 수치는 제공 자료를 사용했습니다.</p>${art('assets/lotte-panels-all.svg','롯데홈쇼핑 라이브 판넬 전체 15종','방송 판넬 전체 15종 · 이미지 클릭 시 확대','host-cover')}`)+section('방송 세트 VMD',`<p>제품 구성과 컬러에 맞춰 방송용 진열을 제안했습니다.</p><div class="host-scene"><div class="host-scene-photos">${art('assets/lotte-studio-wide.png','덴클 홈쇼핑 스튜디오 전경','실제 스튜디오 전경','host-photo host-photo-wide')}${art('assets/lotte-studio-close.png','덴클 홈쇼핑 방송 중 제품 매대','방송 중 제품 진열','host-photo host-photo-close')}</div>${art('assets/lotte-vmd.png','덴클 홈쇼핑 제품 진열 VMD 시안','제품 진열 VMD 시안','host-vmd-overlay')}</div>`)+section('프로젝트 노트',`<div class="change-points">${w.notes.map(n=>`<div><h3>${esc(n.heading)}</h3><p>${esc(n.body)}</p></div>`).join('')}</div>`);
  }
  function andarThumbnail(work) {
    return `<div class="andar-thumbnail"><img src="${esc(work.image)}" alt="" loading="lazy" decoding="async"><img src="${esc(work.mobileImage)}" alt="" loading="lazy" decoding="async"></div>`;
  }

  function andarFestivalStudy() {
    const work = byKey.andarFestival;
    const visuals = [
      { src: work.image, label: 'PC', dimensions: '2000 × 750', alt: work.alt },
      { src: work.mobileImage, label: 'MO', dimensions: '1000 × 1300', alt: '안다르 11주년 브랜드 페스티벌 모바일 키비주얼' },
    ];
    return head('PROMOTION / 개인 프로젝트 · 콘셉트 시안', title(work), work.summary)
      + facts([['프로젝트', '개인 프로젝트 · 프로모션 콘셉트 시안'], ['제작 범위', '브랜드 페스티벌 키비주얼 · PC·MO'], ['기여도', work.contribution]])
      + `<section class="detail-section andar-showcase" aria-label="PC 및 모바일 키비주얼"><div class="andar-visual-pair">${visuals.map(visual => `<figure class="andar-visual"><figcaption><strong>${visual.label}</strong><span>${visual.dimensions}</span></figcaption><a href="${esc(visual.src)}" data-enlarge aria-label="${esc(visual.alt)} 크게 보기"><img src="${esc(visual.src)}" alt="${esc(visual.alt)}" decoding="async"></a><p class="image-caption"><a href="${esc(visual.src)}" data-enlarge>이미지 크게 보기 ↗</a></p></figure>`).join('')}</div></section>`
      + section('디자인 포인트', `<div class="change-points andar-notes">${work.notes.map(note => `<div><h3>${esc(note.heading)}</h3><p>${detailCopy(note.body)}</p></div>`).join('')}</div>`);
  }

  function motiveStoneStudy(){
    const w=byKey.motiveStone;
    const art=(id,caption)=>`<figure class="motive-page"><a href="assets/motivestone-${id}.jpg" data-enlarge aria-label="${esc(caption)} 크게 보기"><img src="assets/motivestone-${id}.jpg" alt="${esc(caption)}" loading="lazy"></a><figcaption><span>${esc(caption)}</span><a href="assets/motivestone-${id}.jpg" data-enlarge>크게 보기 ↗</a></figcaption></figure>`;
    return head('DETAIL PAGE / 외주 프로젝트 · AI 활용',w.title,w.summary)+facts([['브랜드 / 의뢰사','모티브스톤 / 오뉴월스테이'],['기여도',w.contribution],['AI 활용','제품 연출컷 생성']])+
      section('키치한 무드로 보여주는 미장재',`<p>제품 연출컷을 전면에 두고, 제품 특징과 사용 제안을 나눠 배치했습니다.</p><div class="motive-pages">${art(48,'제품 소개 · 체크포인트')}${art(49,'사용 제안 · 제품 라인업')}</div>`)+
      section('시공 과정을 단계별로',`<p>가루 교반부터 작업까지, 제공받은 시공 이미지를 단계별 프레임에 배치해 컬러 설명과 연결했습니다.</p><div class="motive-pages motive-pages-single">${art(47,'컬러 안내 · 시공 과정')}</div>`)+
      section('기능 정보를 읽기 쉽게',`<p>인증 자료는 체크리스트로, 기능은 비교 이미지로 정리했습니다.</p><div class="motive-pages">${art(34,'안전성 · 인증 정보')}${art(35,'소재 특성 · 기능 설명')}</div>`)+
      section('프로젝트 노트',`<div class="change-points">${w.notes.map(n=>`<div><h3>${esc(n.heading)}</h3><p>${esc(n.body)}</p></div>`).join('')}</div>`);
  }
  function singleStudy(w){const personal=w.personal?'개인 프로젝트':'실무 프로젝트';let body=head(`${typeNames[w.type]||w.category} / ${personal}`,title(w),w.summary,w.periodLabel)+facts([['구분',w.category],['기여도',w.contribution],['프로젝트',personal+(w.type==='visual'?' · AI 생성 비주얼':'')]]);if(w.key==='pinkHaloTintLaunch'){body+=section('제품의 컬러가 기억되는 런칭 화면',`<p>틴트명과 컬러 라인업을 직접 기획하고, AI로 모델 이미지를 제작했습니다.</p>`+image(w.image,w.alt,'가상 신제품 출시 시안 · 실제 브랜드 의뢰 또는 집행 성과를 의미하지 않습니다.'));body+=section('디자인 포인트',`<div class="change-points"><div><span>01 — COLOR</span><h3>제품과 무드의 연결</h3><p>핑크 톤과 글로시한 메이크업 이미지로 밝고 가벼운 제품 분위기를 표현했습니다.</p></div><div><span>02 — PRODUCT</span><h3>컬러 라인업 구성</h3><p>제품명과 발색 컬러를 한 화면에서 비교할 수 있도록 배치했습니다.</p></div><div><span>03 — LAYOUT</span><h3>출시 메시지의 우선순위</h3><p>모델 이미지, 제품명, 컬러 정보의 위계를 구분해 신상품의 인상을 전달했습니다.</p></div></div>`);}else{body+=w.sections?w.sections.map(s=>section(s.title,`<p>${detailCopy(s.description)}</p><div class="ad-gallery">${s.images.map(a=>`<figure class="ad-artwork ${a.format==='square'?'ad-square':a.format==='narrow'?'ad-narrow':'ad-banner'}"><a href="${esc(a.image)}" data-enlarge aria-label="${esc(a.alt)} 크게 보기"><img src="${esc(a.image)}" alt="${esc(a.alt)}" loading="lazy"></a><figcaption>${esc(a.caption)}<a href="${esc(a.image)}" data-enlarge>이미지 크게 보기 ↗</a></figcaption></figure>`).join('')}</div>`)).join(''):w.events?w.events.map(e=>section('EVENT '+Number(e.number)+' · '+e.title,`<p>${detailCopy(e.description)}</p>`+image(e.image,e.alt))).join(''):section(w.comparisonLayout?'촬영 원본과 보정 결과':'디자인 결과',image(w.image,w.alt,w.personal?'개인 제작 시안 · AI 활용 범위는 아래 제작 내용에 기재했습니다.':''));const fields=w.notes.filter(({heading,body})=>heading!=='기여도'||body!==w.contribution).map(({heading,body})=>[heading,body]);if(fields.length)body+=section('프로젝트 노트',`<div class="change-points">${fields.map(([k,v])=>`<div><h3>${esc(k)}</h3><p>${detailCopy(v)}</p></div>`).join('')}</div>`);}if(w.supplement){const s=w.supplement;body+=section(s.title,`<p>${detailCopy(s.description)}</p>`+image(s.image,s.alt));}return body;}

  const homeHash = '#home';
  const sections = [...document.querySelectorAll('[data-view]')];
  const viewByHash = {
    '#archive': 'work', '#selected': 'work', '#profile': 'about',
    '#resume': 'resume', '#improvements': 'improvements',
  };
  const openers = new Map();
  let activeHash = '';
  let activeParent = '';
  let activeSection = null;
  let backPending = false;

  function showSection(name) {
    activeSection = sections.find(section => section.dataset.view === name);
    for (const section of sections) section.hidden = section !== activeSection;
  }

  function defaultParent(hash) {
    if (hash === '#project/corduroyRenewal' || hash === '#project/' + workflowCase.key) return '#improvements';
    if (hash.startsWith('#project/') || hash === '#improvements') return '#archive';
    return homeHash;
  }

  function rememberScroll() {
    history.replaceState({ ...history.state, portfolioScroll: window.scrollY }, '');
  }

  function closeWindow() {
    if (viewer.open) {
      viewer.close();
      return;
    }
    if (backPending || (!dialog.open && !activeSection?.matches('.desktop-window'))) return;
    if (activeParent) {
      rememberScroll();
      backPending = true;
      history.back();
    } else {
      history.replaceState(null, '', defaultParent(activeHash));
      route(true);
    }
  }

  function renderProject(key, projectSource) {
    const w = byKey[key];
    const studies = {
      andarFestival: andarFestivalStudy, motiveStone: motiveStoneStudy, denclePackage: packageStudy, hostPanel: hostStudy,
      channel: channelStudy, connectKinloch: renewalStudy, fashionContent: fashionStudy,
      corduroyRenewal: corduroyStudy,
    };
    const study = Object.hasOwn(studies,key) ? studies[key] : null;
    const performanceEntry = (projectSource === '#improvements' || key === workflowCase.key) && Object.hasOwn(performanceCases, key);
    if (!Object.hasOwn(byKey,key) && !study && !performanceEntry) return false;
    const body = performanceEntry ? performanceStudy(key) : study ? study() : singleStudy(w);
    const sourceLabel = { '#home': '포트폴리오 홈', '#improvements': '성과·개선 사례' };
    content.innerHTML = `<article class="detail-wrap">${body}<div class="detail-end"><a data-close-project href="${esc(projectSource)}">← ${sourceLabel[projectSource] || '작업 목록'}</a><a href="mailto:8403ss@naver.com">문의하기 ↗</a></div></article>`;
    if (!dialog.open) dialog.showModal();
    document.body.classList.add('modal-open');
    content.scrollTop = 0;
    const caseTitles = { channel: channelTitle, fashionContent: '에든버러클럽 SNS·시즌 프로모션', corduroyRenewal: corduroyTitle };
    document.title = (caseTitles[key] || title(catalogByKey[key])) + ' — 권혜지';
    content.querySelector('h1').focus({preventScroll:true});
    return true;
  }

  content.addEventListener('click', event => {
    const stateButton = event.target.closest('[data-corduroy-state]');
    if (stateButton) {
      const art = stateButton.closest('.corduroy-art');
      for (const item of art.querySelectorAll('[data-corduroy-state]')) {
        item.setAttribute('aria-pressed', String(item === stateButton));
        document.getElementById(item.getAttribute('aria-controls')).hidden = item !== stateButton;
      }
      return;
    }
    const button = event.target.closest('[data-comparison]');
    if (!button) return;
    const before = button.dataset.comparison === 'before';
    const work = byKey.connectKinloch;
    const img = document.getElementById('renewal-image');
    img.src = before ? work.beforeImage : work.image;
    img.alt = '커넥트킨록 상세페이지 ' + (before ? '개선 전' : '개선 후');
    document.getElementById('renewal-original').href = img.src;
    for (const item of content.querySelectorAll('[data-comparison]')) {
      item.setAttribute('aria-pressed', String(item === button));
    }
  });

  function route(focus = false) {
    backPending = false;
    let hash = location.hash || homeHash;
    if (hash === activeHash) return;

    const returning = activeParent === hash;
    activeHash = hash;
    activeParent = history.state?.portfolioParent || '';
    if (hash.startsWith('#project/')) {
      const projectSource = activeParent || defaultParent(hash);
      showSection(projectSource === homeHash ? 'home' : viewByHash[projectSource] || 'work');
      const key = hash.slice('#project/'.length);
      if (renderProject(key, projectSource)) {
        const work = catalogByKey[key];
        trackPortfolio('portfolio_project_view', {
          content_group: 'Projects',
          project_id: key,
          project_name: title(work),
          work_category: groups[work.type],
          work_sector: sectorOf(work),
          source_section: viewByHash[projectSource] || 'home',
        });
        return;
      }
      history.replaceState(null, '', '#archive');
      activeHash = hash = '#archive';
      activeParent = '';
    }

    if (viewer.open) viewer.close();
    if (dialog.open) dialog.close();
    document.body.classList.remove('modal-open');
    const sectionName = viewByHash[hash] || 'home';
    showSection(sectionName);
    const sectionTitles = { home: 'Home', work: 'Work', about: 'About me', resume: 'Resume', improvements: '성과·개선 사례' };
    document.title = sectionName === 'home' ? '권혜지 — Web & Content Designer' : sectionTitles[sectionName] + ' — 권혜지';
    trackPortfolio('portfolio_section_view', {
      content_group: 'Portfolio',
      section_name: sectionName,
    });

    if (focus) {
      window.scrollTo(0, history.state?.portfolioScroll || 0);
      const opener = returning ? openers.get(hash) : null;
      const focusTarget = opener?.getClientRects().length ? opener : activeSection.querySelector('h1');
      focusTarget.focus({preventScroll:true});
    }
  }

  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    if (link.matches('.desktop-window .window-bar .window-control, [data-close-project]')) {
      event.preventDefault();
      closeWindow();
      return;
    }

    const next = link.getAttribute('href');
    if (next !== homeHash && !Object.hasOwn(viewByHash, next) && !next.startsWith('#project/')) return;
    event.preventDefault();
    if (next === activeHash) return;
    rememberScroll();
    openers.set(activeHash, link);
    history.pushState({portfolioParent: activeHash}, '', next);
    route(true);
  });

  document.addEventListener('click', event => {
    const contact = event.target.closest('a[href^="mailto:"]');
    if (!contact || event.defaultPrevented) return;
    trackPortfolio('portfolio_contact_click', {
      section_name: dialog.open ? 'project' : activeSection?.dataset.view || 'home',
    });
  });

  function topWindow() {
    if (viewer.open) return viewer;
    if (dialog.open) return dialog;
    return activeSection?.matches('.desktop-window') ? activeSection : null;
  }

  function onWindowBackdrop(layer, event) {
    if (layer === viewer && event.target.matches(".image-viewer-canvas, .viewer-art")) return true;
    if (layer === dialog || layer === viewer) {
      if (event.target !== layer) return false;
      const bounds = layer.getBoundingClientRect();
      return event.clientX < bounds.left || event.clientX >= bounds.right ||
        event.clientY < bounds.top || event.clientY >= bounds.bottom;
    }
    return !layer.contains(event.target) &&
      !event.target.closest('a, button, input, select, textarea, label, [contenteditable], [role="button"]');
  }

  let pressedBackdrop = null;
  document.addEventListener('pointerdown', event => {
    const layer = topWindow();
    pressedBackdrop = event.button === 0 && event.isPrimary && layer && onWindowBackdrop(layer, event) ? layer : null;
  });
  document.addEventListener('pointercancel', () => { pressedBackdrop = null; });
  document.addEventListener('click', event => {
    const layer = pressedBackdrop;
    pressedBackdrop = null;
    if (!event.defaultPrevented && event.detail > 0 && layer && layer === topWindow() && onWindowBackdrop(layer, event)) {
      closeWindow();
    }
  });

  document.getElementById('close-project').addEventListener('click', closeWindow);
  document.getElementById('dismiss-project').addEventListener('click', closeWindow);
  dialog.addEventListener('cancel', event => { event.preventDefault(); closeWindow(); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !event.defaultPrevented && !viewer.open && !dialog.open && topWindow()) {
      event.preventDefault();
      closeWindow();
    }
  });
  history.scrollRestoration = 'manual';
  window.addEventListener('hashchange', () => route(true));
  route();
})();
