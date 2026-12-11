import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <div>
        <Link to="/">Kezdőlap</Link>
      </div>
      <div>
        <Link to="/books">Könyvek</Link>
      </div>
      <div>
        <Link to="/admin">Admin</Link>
      </div>
      <div>
        <Link to="/favorites">Kedvenceim</Link>
      </div>
    </nav>
  );
}
export default Navbar;
