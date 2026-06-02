function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">Destination Explorer</div>

      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#schedule">Schedule</a></li>
        <li><a href="#membership">Membership</a></li>
        <li><a href="#pricing">Pricing</a></li>
      </ul>

      <button className="explore-btn">
        Explore
      </button>
    </nav>
  );
}

export default Navbar;