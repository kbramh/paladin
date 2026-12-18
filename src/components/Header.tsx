export default function Header() {
  return (
    <header className="header-component-navbar">
      <a className="paladin-logo-anchor-tag" href="/">
        <div className="paladin-logo">Logo</div>
      </a>
      <nav className="header-component-nav-right">
        <div className="header-component-top-nav">
          <ul>
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/pages/reportFraud.html">Report Fraud</a>
            </li>
            <li>
              <a href="/pages/communityRules.html">Community Rules</a>
            </li>
            <li>
              <a href="/pages/faqs.html">FAQs</a>
            </li>
            <li>
              <a href="/pages/contactUs.html">Contact Us</a>
            </li>
          </ul>
        </div>
        <div className="header-component-right-icons">
          <a href="#">🔍</a>
        </div>
      </nav>
    </header>
  );
}
