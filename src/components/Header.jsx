function Header() {
  return (
    <header class="container main-header">
      <nav class="main-nav flexbox">
        <a href="/" class="link logo-link">
          <img
            class="logo"
            src="/assets/images/Bejamas_.svg"
            alt="BAJAMAS logo"
            role="img"
            width="124"
            height="19.67"
          />
        </a>
        <a href="#" class="link shopping-cart icon-btn">
          <img
            class="icon"
            src="/assets/images/icons/shopping-cart.svg"
            alt="shopping cart icon"
            role="img"
            width="32"
            height="32"
          />
          <span class="count">1</span>
        </a>
      </nav>
    </header>
  );
}

export default Header;
