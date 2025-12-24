import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header style={{ marginBottom: "1rem" }}>
      <h1 className="h1">Task Tracker</h1>

      <nav style={{ display: "flex", gap: "1rem" }} className="nav">
        <Link to="/">Home</Link>
        <Link to="/stats">Stats</Link>
      </nav>
    </header>
  );
};

export default Header;
