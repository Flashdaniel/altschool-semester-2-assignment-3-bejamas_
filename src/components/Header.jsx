function Header() {
  return (
    <header className="container main-header">
      <nav className="main-nav flexbox">
        <a href="/" className="link logo-link">
          <img
            className="logo"
            src="/assets/images/Bejamas_.svg"
            alt="BAJAMAS logo"
            role="img"
            width="124"
            height="19.67"
          />
        </a>
        <a href="#" className="link shopping-cart icon-btn">
          <img
            className="icon"
            src="/assets/images/icons/shopping-cart.svg"
            alt="shopping cart icon"
            role="img"
            width="32"
            height="32"
          />
          <span className="count">1</span>
        </a>
      </nav>
    </header>
  );
}

export default Header;
