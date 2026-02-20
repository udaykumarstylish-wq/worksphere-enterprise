import { useDispatch } from "react-redux";
import { logout } from "../features/authSlice";

export default function Navbar() {
  const dispatch = useDispatch();

  return (
    <div className="navbar">
      <button
        className="button primary"
        onClick={() => dispatch(logout())}
      >
        Logout
      </button>
    </div>
  );
}
