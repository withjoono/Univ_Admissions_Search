import { Link } from '@tanstack/react-router';

export function AppHeader() {
  return <>
    <a className="skip-link" href="#main-content">본문으로 건너뛰기</a>
    <header className="app-header">
      <div className="header-inner">
        <Link to="/" className="app-brand" aria-label="T검색 홈"><img src="/logo.png" alt="T검색 로고" width={38} height={38} /><span>T검색<small>by T스쿨</small></span></Link>
        <nav className="app-nav" aria-label="주 메뉴">
          <Link to="/" activeOptions={{ exact: true }} activeProps={{ className: 'active', 'aria-current': 'page' }}>전형 검색</Link>
          <Link to="/promo" activeOptions={{ exact: true }} activeProps={{ className: 'active', 'aria-current': 'page' }}>서비스 소개</Link>
          <Link to="/promo/guide" activeProps={{ className: 'active', 'aria-current': 'page' }}>이용 가이드</Link>
        </nav>
        {/* T스쿨 생태계 홈 버튼 — 허브 home-button.js 가 채운다(고등 전용 앱이라 항상 T스쿨) */}
        <span data-tskool-home="" className="hub-home-slot" />
      </div>
    </header>
  </>;
}
