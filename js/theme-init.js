// 페이지가 그려지기 전에 저장된 테마(또는 시스템 설정)를 먼저 적용해
// 새로고침 시 라이트 → 다크로 깜빡이는 현상을 막는다.
// (main.js는 defer로 늦게 실행되므로 이 작은 스크립트만 <head>에서 즉시 실행)
(() => {
  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = saved ?? (prefersDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', theme);
})();
