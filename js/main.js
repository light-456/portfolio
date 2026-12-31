/* =========================================================
   설정값 (README에 명시)
   ========================================================= */
const CONFIG = {
  githubUser: 'light-456',
  navScrollThreshold: 60,     // 이 값(px) 이상 스크롤 시 헤더 배경 변경
  scrollTopThreshold: 300,    // 이 값(px) 이상 스크롤 시 맨 위로 버튼 표시
  revealThreshold: 0.2,       // Intersection Observer 임계값
  cacheMinutes: 10,           // API 응답 캐시 (레이트 리밋 보호)
};

/* =========================================================
   공통 유틸
   ========================================================= */
const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => parent.querySelectorAll(selector);

// innerHTML에 외부 데이터(저장소 설명 등)를 넣기 전에 이스케이프 → XSS 방지
const escapeHTML = (str = '') =>
  str.replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[ch]);

/* =========================================================
   1. 다크 모드  (클릭 → theme 상태 변경 → 화면 스타일 변경)
   ========================================================= */
const themeToggle = $('#theme-toggle');

const renderTheme = (theme) => {
  document.documentElement.setAttribute('data-theme', theme);
  const isDark = theme === 'dark';
  themeToggle.innerHTML = `<i class="fa-solid ${isDark ? 'fa-sun' : 'fa-moon'}" aria-hidden="true"></i>`;
  themeToggle.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
};

let theme = document.documentElement.getAttribute('data-theme') ?? 'light';
renderTheme(theme);

themeToggle.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';   // 상태 변경
  localStorage.setItem('theme', theme);          // 상태 유지
  renderTheme(theme);                            // 렌더링
});

// 사용자가 직접 고른 적이 없으면 시스템 설정 변경을 따라간다
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
  if (localStorage.getItem('theme')) return;
  theme = e.matches ? 'dark' : 'light';
  renderTheme(theme);
});

/* =========================================================
   2. 햄버거 메뉴
   ========================================================= */
const hamburger = $('#hamburger');
const navMenu = $('#nav-menu');

const setMenuOpen = (open) => {
  navMenu.classList.toggle('active', open);
  hamburger.classList.toggle('active', open);
  hamburger.setAttribute('aria-expanded', String(open));
  hamburger.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
};

hamburger.addEventListener('click', () => {
  setMenuOpen(!navMenu.classList.contains('active'));
});

/* =========================================================
   3. 부드러운 스크롤 (앵커 링크)
   ========================================================= */
$$('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = $(link.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
    history.pushState(null, '', link.getAttribute('href'));
    setMenuOpen(false); // 모바일에서 메뉴 클릭 시 자동으로 닫기
  });
});

/* =========================================================
   4. 스크롤: 헤더 배경 변경 + 맨 위로 버튼
   ========================================================= */
const header = $('#header');
const scrollTopBtn = $('#scroll-top');

const onScroll = () => {
  const { scrollY } = window;
  header.classList.toggle('scrolled', scrollY >= CONFIG.navScrollThreshold);
  scrollTopBtn.classList.toggle('visible', scrollY >= CONFIG.scrollTopThreshold);
};

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* =========================================================
   5. 스크롤 애니메이션 (Intersection Observer)
   ========================================================= */
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.classList.add('show');
      observer.unobserve(target); // 한 번만 실행
    });
  },
  { threshold: CONFIG.revealThreshold }
);

const observeReveal = (root = document) => {
  $$('.reveal:not(.show)', root).forEach((el) => revealObserver.observe(el));
};
observeReveal();

/* =========================================================
   6. 타이핑 효과 (보너스)
   ========================================================= */
const typingEl = $('#typing-text');
const phrases = ['40년 소방관', '『사람 안의 빛』 저자', '몸과 마음을 잇는 사람', '만들고 나누는 사람'];

const startTyping = () => {
  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const tick = () => {
    const current = phrases[phraseIndex];
    charIndex += deleting ? -1 : 1;
    typingEl.textContent = current.slice(0, charIndex);

    let delay = deleting ? 50 : 100;
    if (!deleting && charIndex === current.length) {
      deleting = true;
      delay = 1600;
    } else if (deleting && charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 400;
    }
    setTimeout(tick, delay);
  };
  tick();
};

if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  typingEl.textContent = phrases[0];
} else {
  startTyping();
}

/* =========================================================
   7. Projects: GitHub API
      (요청 → status 상태 변경 → Projects 섹션 렌더링)
      (필터 클릭 → filter 상태 변경 → 목록 렌더링)
   ========================================================= */
const projectsRoot = $('#projects-root');
const filtersEl = $('#filters');

const projectState = {
  status: 'idle',   // 'loading' | 'success' | 'error'
  repos: [],
  filter: 'All',
  errorMessage: '',
};

const setProjectState = (patch) => {
  Object.assign(projectState, patch);
  renderProjects();
};

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('ko-KR', { year: 'numeric', month: 'short', day: 'numeric' });

const repoCard = ({ name, html_url, description, language, stargazers_count, forks_count, updated_at }) => `
  <article class="card reveal">
    <h3 class="card__title">
      <a href="${escapeHTML(html_url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(name)}</a>
    </h3>
    <p class="card__desc">${escapeHTML(description ?? '설명이 없습니다.')}</p>
    <div class="card__meta">
      ${language ? `<span><i class="fa-solid fa-code" aria-hidden="true"></i> ${escapeHTML(language)}</span>` : ''}
      <span><i class="fa-solid fa-star" aria-hidden="true"></i> ${stargazers_count}</span>
      <span><i class="fa-solid fa-code-fork" aria-hidden="true"></i> ${forks_count}</span>
      <span><i class="fa-regular fa-clock" aria-hidden="true"></i> ${formatDate(updated_at)}</span>
    </div>
  </article>`;

const renderFilters = () => {
  const { status, repos, filter } = projectState;
  if (status !== 'success' || repos.length === 0) {
    filtersEl.innerHTML = '';
    return;
  }
  const languages = ['All', ...new Set(repos.map(({ language }) => language).filter(Boolean))];
  filtersEl.innerHTML = languages
    .map((lang) => `
      <button type="button" class="filter-btn ${lang === filter ? 'active' : ''}"
              data-lang="${escapeHTML(lang)}" aria-pressed="${lang === filter}">${escapeHTML(lang)}</button>`)
    .join('');
};

const renderProjects = () => {
  const { status, repos, filter, errorMessage } = projectState;
  renderFilters();

  if (status === 'loading') {
    projectsRoot.innerHTML = `
      <div class="status" role="status">
        <div class="spinner" aria-hidden="true"></div>
        <p>로딩 중...</p>
      </div>`;
    return;
  }

  if (status === 'error') {
    projectsRoot.innerHTML = `
      <div class="status status--error" role="alert">
        <i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i>
        <p>프로젝트를 불러올 수 없습니다.</p>
        <p>${escapeHTML(errorMessage)}</p>
        <button type="button" class="btn btn--primary" id="retry-btn">다시 시도</button>
      </div>`;
    return;
  }

  const visible = filter === 'All' ? repos : repos.filter(({ language }) => language === filter);

  if (visible.length === 0) {
    projectsRoot.innerHTML = `
      <div class="status">
        <i class="fa-regular fa-folder-open" aria-hidden="true"></i>
        <p>표시할 프로젝트가 없습니다.</p>
      </div>`;
    return;
  }

  projectsRoot.innerHTML = `<div class="projects">${visible.map(repoCard).join('')}</div>`;
  observeReveal(projectsRoot);
};

const CACHE_KEY = `repos:${CONFIG.githubUser}`;

const readCache = () => {
  try {
    const { savedAt, data } = JSON.parse(sessionStorage.getItem(CACHE_KEY)) ?? {};
    const fresh = savedAt && Date.now() - savedAt < CONFIG.cacheMinutes * 60 * 1000;
    return fresh ? data : null;
  } catch {
    return null;
  }
};

const fetchRepos = async ({ useCache = true } = {}) => {
  const cached = useCache && readCache();
  if (cached) {
    setProjectState({ status: 'success', repos: cached });
    return;
  }

  setProjectState({ status: 'loading', errorMessage: '' });

  try {
    const url = `https://api.github.com/users/${CONFIG.githubUser}/repos?sort=updated&per_page=100`;
    const response = await fetch(url, { headers: { Accept: 'application/vnd.github+json' } });

    if (!response.ok) {
      const remaining = response.headers.get('x-ratelimit-remaining');
      if (response.status === 403 || response.status === 429 || remaining === '0') {
        const reset = Number(response.headers.get('x-ratelimit-reset')) * 1000;
        const when = reset ? ` (${new Date(reset).toLocaleTimeString('ko-KR')} 이후 다시 시도)` : '';
        throw new Error(`GitHub API 요청 한도를 초과했습니다${when}`);
      }
      if (response.status === 404) throw new Error('GitHub 사용자를 찾을 수 없습니다.');
      throw new Error(`서버 응답 오류 (${response.status})`);
    }

    const data = await response.json();
    const repos = data.filter(({ fork }) => !fork); // 포크한 저장소는 제외
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), data: repos }));
    setProjectState({ status: 'success', repos, filter: 'All' });
  } catch (error) {
    const message = error instanceof TypeError ? '네트워크 연결을 확인해 주세요.' : error.message;
    setProjectState({ status: 'error', errorMessage: message });
  }
};

// 이벤트 위임: 동적으로 생성되는 버튼도 처리
filtersEl.addEventListener('click', (event) => {
  const button = event.target.closest('.filter-btn');
  if (!button) return;
  setProjectState({ filter: button.dataset.lang });
});

projectsRoot.addEventListener('click', (event) => {
  if (event.target.closest('#retry-btn')) fetchRepos({ useCache: false });
});

fetchRepos();

/* =========================================================
   8. Contact 폼 유효성 검사
      (입력 → 유효성 상태 변경 → 에러 메시지 표시/숨김)
   ========================================================= */
const form = $('#contact-form');
const successEl = $('#form-success');
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const validators = {
  name: (value) => (value ? '' : '이름을 입력해 주세요.'),
  email: (value) => {
    if (!value) return '이메일을 입력해 주세요.';
    return EMAIL_REGEX.test(value) ? '' : '올바른 이메일 형식이 아닙니다. (예: you@example.com)';
  },
  message: (value) => {
    if (!value) return '메시지를 입력해 주세요.';
    return value.length >= 10 ? '' : `메시지는 10자 이상 입력해 주세요. (현재 ${value.length}자)`;
  },
};

// 필드별 상태: { touched, error }
const formState = Object.fromEntries(
  Object.keys(validators).map((name) => [name, { touched: false, error: '' }])
);

const renderField = (name) => {
  const { touched, error } = formState[name];
  const input = form.elements[name];
  const showError = touched && Boolean(error);
  $(`#${name}-error`).textContent = showError ? error : '';
  input.closest('.form__field').classList.toggle('invalid', showError);
  input.setAttribute('aria-invalid', String(showError));
  if (showError) input.setAttribute('aria-describedby', `${name}-error`);
  else input.removeAttribute('aria-describedby');
};

const validateField = (name) => {
  formState[name].error = validators[name](form.elements[name].value.trim());
  renderField(name);
  return !formState[name].error;
};

Object.keys(validators).forEach((name) => {
  const input = form.elements[name];

  input.addEventListener('input', () => {
    successEl.textContent = '';
    validateField(name);
  });

  input.addEventListener('blur', () => {
    formState[name].touched = true;
    validateField(name);
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const results = Object.keys(validators).map((name) => {
    formState[name].touched = true;
    return validateField(name);
  });

  if (results.includes(false)) {
    const firstInvalid = Object.keys(validators).find((name) => formState[name].error);
    form.elements[firstInvalid].focus();
    return;
  }

  const { value: name } = form.elements.name;
  successEl.textContent = `${name.trim()}님, 메시지가 전송되었습니다. 감사합니다! 🎉`;
  form.reset();
  Object.keys(formState).forEach((key) => {
    formState[key] = { touched: false, error: '' };
    renderField(key);
  });
});

/* =========================================================
   9. 읽은 책: 주제 필터 + 더 보기 + 뒤집히는 카드
   - 상태: 고른 주제, 보이는 권수, 뒤집힌 카드 id 모음
   - 이벤트 → setBookState → renderBooks (Projects와 같은 흐름)
   ========================================================= */
const booksRoot = $('#books-root');
const bookFiltersEl = $('#book-filters');
const booksMoreBtn = $('#books-more');
const booksCountEl = $('#books-count');
const BOOKS_PAGE = 6;

const bookState = { theme: 'all', visible: BOOKS_PAGE, flipped: new Set() };

const setBookState = (patch) => {
  Object.assign(bookState, patch);
  renderBooks();
};

const formatKoreanDate = (iso) => {
  if (!iso) return '';
  const [y, m, d] = iso.split('-');
  return `${y}. ${Number(m)}. ${Number(d)}.`;
};

const infoRow = (label, value) => (value ? `<div><dt>${label}</dt><dd>${escapeHTML(value)}</dd></div>` : '');

const bookCard = ({ id, theme, title, summary, author, publisher, reviewedAt, moving, verdict, url }) => {
  const flipped = bookState.flipped.has(id);
  return `
  <article class="book${flipped ? ' is-flipped' : ''}" data-id="${escapeHTML(id)}" data-shelf="${escapeHTML(theme)}">
    <div class="book__inner">
      <div class="book__face book__face--front"${flipped ? ' inert' : ''}>
        <p class="card__label">${escapeHTML([BOOK_THEMES[theme], formatKoreanDate(reviewedAt)].filter(Boolean).join(' · '))}</p>
        <h3 class="book__title">『${escapeHTML(title)}』</h3>
        <p class="book__summary">${escapeHTML(summary)}</p>
        <button type="button" class="book__toggle" aria-expanded="false">
          책 정보 보기 <i class="fa-solid fa-rotate" aria-hidden="true"></i>
        </button>
      </div>
      <div class="book__face book__face--back"${flipped ? '' : ' inert'}>
        <h3 class="book__title">『${escapeHTML(title)}』</h3>
        <dl class="book__info">
          ${infoRow('저자', author)}
          ${infoRow('출판사', publisher)}
          ${infoRow('후기', formatKoreanDate(reviewedAt))}
        </dl>
        ${moving ? `<p class="book__moving"><strong>감동</strong> ${escapeHTML(moving)}</p>` : ''}
        <p class="book__verdict">${verdict ? `<strong>한 줄 평</strong> ${escapeHTML(verdict)}` : ''}</p>
        <div class="book__actions">
          ${url ? `<a class="book__link" href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">
            블로그 원문 <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
          </a>` : ''}
          <button type="button" class="book__toggle" aria-expanded="true">
            앞면으로 <i class="fa-solid fa-rotate-left" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    </div>
  </article>`;
};

const renderBookFilters = () => {
  const themes = [['all', '전체'], ...Object.entries(BOOK_THEMES)];
  bookFiltersEl.innerHTML = themes
    .map(([key, label]) => {
      const count = key === 'all' ? BOOKS.length : BOOKS.filter((b) => b.theme === key).length;
      const active = bookState.theme === key;
      return `<button type="button" class="filter-btn${active ? ' active' : ''}" data-theme="${key}" aria-pressed="${active}">${label} ${count}</button>`;
    })
    .join('');
};

const renderBooks = () => {
  const list = bookState.theme === 'all' ? BOOKS : BOOKS.filter((b) => b.theme === bookState.theme);
  const shown = list.slice(0, bookState.visible);

  renderBookFilters();
  booksRoot.innerHTML = shown.map(bookCard).join('');
  booksCountEl.textContent = `${list.length}권 중 ${shown.length}권`;
  booksMoreBtn.hidden = shown.length >= list.length;
};

// 카드 하나만 뒤집을 때는 목록 전체를 다시 그리지 않고 그 카드만 갱신한다
const renderBookFlip = (card) => {
  const flipped = bookState.flipped.has(card.dataset.id);
  card.classList.toggle('is-flipped', flipped);
  // 보이지 않는 면은 inert로 키보드 포커스·스크린리더에서 제외
  $('.book__face--front', card).inert = flipped;
  $('.book__face--back', card).inert = !flipped;
  const face = flipped ? '.book__face--back' : '.book__face--front';
  $(`${face} .book__toggle`, card).focus({ preventScroll: true });
};

const toggleBook = (card) => {
  const { id } = card.dataset;
  if (bookState.flipped.has(id)) bookState.flipped.delete(id);
  else bookState.flipped.add(id);
  renderBookFlip(card);
};

if (booksRoot && typeof BOOKS !== 'undefined') {
  renderBooks();

  // 이벤트 위임: 카드 어디를 눌러도 뒤집히되, 원문 링크는 그대로 이동
  booksRoot.addEventListener('click', (e) => {
    if (e.target.closest('a')) return;
    const card = e.target.closest('.book');
    if (card) toggleBook(card);
  });

  bookFiltersEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-theme]');
    if (btn) setBookState({ theme: btn.dataset.theme, visible: BOOKS_PAGE });
  });

  booksMoreBtn.addEventListener('click', () => {
    const firstNew = bookState.visible;
    setBookState({ visible: bookState.visible + BOOKS_PAGE });
    // 새로 나타난 첫 카드로 포커스를 옮겨 키보드 사용자가 이어서 읽을 수 있게 한다
    $$('.book', booksRoot)[firstNew]?.querySelector('.book__toggle')?.focus({ preventScroll: true });
  });
}

/* =========================================================
   10. 논문 찾기: 검색어 + 주제 필터 + 학술 사이트 연결
   - 상태: 검색어, 고른 주제, 보이는 편수
   - 이벤트 → setPaperState → renderPapers (Projects·Books와 같은 흐름)
   ========================================================= */
const papersRoot = $('#papers-root');
const paperForm = $('#paper-form');
const paperInput = $('#paper-query');
const paperFiltersEl = $('#paper-filters');
const paperQuestionsEl = $('#paper-questions');
const papersMoreBtn = $('#papers-more');
const papersCountEl = $('#papers-count');
const paperExtEl = $('#paper-ext');
const PAPERS_PAGE = 6;

const paperState = { query: '', topic: 'all', visible: PAPERS_PAGE };

const setPaperState = (patch) => {
  Object.assign(paperState, patch);
  renderPapers();
};

// 띄어쓰기·대소문자를 무시해 '회복 탄력성'으로도 '회복탄력성'을 찾는다
const squash = (text) => text.toLowerCase().replace(/[\s·,()\-–:]/g, '');

const paperHaystack = ({ ko, title = '', authors, journal, year, summary, keywords = '', topics }) =>
  squash([ko, title, authors, journal, year, summary, keywords, ...topics.map((t) => PAPER_TOPICS[t].label)].join('|'));

// 낱말을 모두 포함한 논문만 남긴다
const findPapers = ({ query, topic }) => {
  const words = query.trim().split(/\s+/).map(squash).filter(Boolean);
  return PAPERS.filter((paper) => {
    if (topic !== 'all' && !paper.topics.includes(topic)) return false;
    const text = paperHaystack(paper);
    return words.every((word) => text.includes(word));
  });
};

const paperItem = ({ ko, title, authors, journal, year, summary, url, mine, open }) => `
  <li class="paper">
    <p class="paper__year">${year}</p>
    <div class="paper__body">
      <h3 class="paper__title">
        <a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(ko)}</a>
      </h3>
      ${title ? `<p class="paper__original" lang="en">${escapeHTML(title)}</p>` : ''}
      <p class="paper__summary">${escapeHTML(summary)}</p>
      <p class="paper__meta">
        ${mine ? '<strong class="paper__mine">함명자 공동 저자</strong>' : ''}
        <span>${escapeHTML([authors, journal].filter(Boolean).join(' · '))}</span>
        ${open ? '<span>무료 원문</span>' : ''}
      </p>
    </div>
  </li>`;

// 지금 검색어를 그대로 들고 학술 사이트로 이동한다. PubMed는 영어로만 찾을 수 있어 주제의 영어 표현을 쓴다
const renderPaperExt = ({ query, topic }) => {
  const words = query.trim();
  const label = topic === 'all' ? '심신통합' : PAPER_TOPICS[topic].label;
  const ko = words || label;
  const en = words && !/[가-힣ㄱ-ㅎ]/.test(words) ? words : PAPER_TOPICS[topic]?.en ?? PAPER_TOPICS.mindbody.en;
  const sites = [
    ['RISS', ko, 'https://www.riss.kr/search/Search.do?query='],
    ['구글 학술검색', ko, 'https://scholar.google.com/scholar?hl=ko&q='],
    ['코리아스칼라', ko, 'https://db.koreascholar.com/Search/Result?field=k&query='],
    ['PubMed', en, 'https://pubmed.ncbi.nlm.nih.gov/?term='],
  ];
  paperExtEl.innerHTML = sites
    .map(([name, term, base]) => `
      <li><a href="${escapeHTML(base + encodeURIComponent(term))}" target="_blank" rel="noopener noreferrer">
        <strong>${name}</strong> <span>‘${escapeHTML(term)}’ 검색</span>
      </a></li>`)
    .join('');
};

const renderPapers = () => {
  const { topic, visible, query } = paperState;
  const list = findPapers(paperState);
  const shown = list.slice(0, visible);

  paperFiltersEl.innerHTML = [['all', { label: '전체' }], ...Object.entries(PAPER_TOPICS)]
    .map(([key, { label }]) => {
      const active = topic === key;
      const count = findPapers({ query, topic: key }).length;
      return `<button type="button" class="filter-btn${active ? ' active' : ''}" data-topic="${key}" aria-pressed="${active}">${label} ${count}</button>`;
    })
    .join('');

  papersRoot.innerHTML = shown.map(paperItem).join('');
  papersCountEl.textContent = list.length
    ? `${list.length}편 중 ${shown.length}편`
    : '이 목록에는 맞는 논문이 없습니다. 낱말을 줄이거나, 아래 학술 사이트에서 찾아보세요.';
  papersMoreBtn.hidden = shown.length >= list.length;
  renderPaperExt(paperState);
};

if (papersRoot && typeof PAPERS !== 'undefined') {
  paperQuestionsEl.innerHTML = PAPER_QUESTIONS
    .map(({ topic, text }) => `<button type="button" class="paper-question" data-topic="${topic}">${text}</button>`)
    .join('');
  renderPapers();

  paperInput.addEventListener('input', () => setPaperState({ query: paperInput.value, visible: PAPERS_PAGE }));
  paperForm.addEventListener('submit', (e) => e.preventDefault()); // 목록은 입력할 때 이미 바뀌었다

  paperFiltersEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-topic]');
    if (!btn) return;
    const { topic } = btn.dataset;
    setPaperState({ topic, visible: PAPERS_PAGE });
    $(`[data-topic="${topic}"]`, paperFiltersEl).focus({ preventScroll: true }); // 다시 그린 버튼에 포커스 유지
  });

  paperQuestionsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-topic]');
    if (!btn) return;
    paperInput.value = '';
    setPaperState({ query: '', topic: btn.dataset.topic, visible: PAPERS_PAGE });
  });

  papersMoreBtn.addEventListener('click', () => {
    const firstNew = paperState.visible;
    setPaperState({ visible: paperState.visible + PAPERS_PAGE });
    $$('.paper a', papersRoot)[firstNew]?.focus({ preventScroll: true });
  });
}

/* =========================================================
   11. Footer 연도
   ========================================================= */
$('#year').textContent = new Date().getFullYear();
