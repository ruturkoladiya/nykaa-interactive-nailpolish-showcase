const Navbar = () => {
  return (
    <nav className="navbar" aria-label="Primary navigation">
      <a className="brand-mark" href="#top" aria-label="Lustre Lab home">
        <span className="brand-glyph" aria-hidden="true">
          LL
        </span>
        <span>
          Lustre
          <strong>Lab</strong>
        </span>
      </a>

      <ul className="nav-links" aria-label="Product categories">
        <li>
          <a href="#shades">Shades</a>
        </li>
        <li>
          <a href="#finish">Finish</a>
        </li>
        <li>
          <a href="#story-title">Ritual</a>
        </li>
      </ul>

      <a className="nav-cta" href="#shades">
        Explore
      </a>
    </nav>
  );
};

export default Navbar;
