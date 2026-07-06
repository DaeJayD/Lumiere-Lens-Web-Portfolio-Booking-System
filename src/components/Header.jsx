function Header({ route, onNavigate }) {
  const active = (target) => route === target;

  return (
    <header className="site-header">
      <button className="brand-lockup" onClick={() => onNavigate('home')} aria-label="Studio home">
        <span className="brand-name">
          <strong>LUMIÈRE <span className="lens">Lens</span></strong>
        </span>
      </button>
      <nav className="social-nav" aria-label="Social links">
        <a href="mailto:studio@lumierelens.photo">Email</a>
        <a href="https://instagram.com/" target="_blank" rel="noreferrer">Instagram</a>
      </nav>
      <nav className="primary-nav" aria-label="Primary navigation">
        <button className={active('about') ? 'active' : ''} onClick={() => onNavigate('about')}>About</button>
        <button className={active('works') || active('work') ? 'active' : ''} onClick={() => onNavigate('works')}>Works</button>
        <button className={active('book') ? 'active' : ''} onClick={() => onNavigate('book')}>Book</button>
        <button className={active('home') ? 'active' : ''} onClick={() => onNavigate('home')}>Home</button>
      </nav>
    </header>
  );
}

export default Header;
