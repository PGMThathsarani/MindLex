import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link> |{" "}
      <Link to="/history">History</Link> |{" "}
      <Link to="/game">Game</Link> |{" "}
      <Link to="/splash">Splash</Link> |{" "}
      <Link to="/win">Win</Link>
    </nav>
  );
}

export default Navbar;