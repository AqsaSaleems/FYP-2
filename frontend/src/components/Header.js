import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();

  return (
    <header style={headerStyle}>
      <h1 style={logoStyle} onClick={() => navigate("/")}>
        NextGen Custom Apparel
      </h1>

      <nav style={navStyle}>
        <button style={btnStyle} onClick={() => navigate("/")}>
          Home
        </button>
        <button style={btnStyle} onClick={() => navigate("/cart")}>
          Cart
        </button>
        {/* Admin button goes directly to login page */}
        <button style={btnStyle} onClick={() => navigate("/admin")}>
          Admin
        </button>
      </nav>
    </header>
  );
};

/* ===== Styles ===== */
const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "10px 20px",
  backgroundColor: "#000",
  color: "#fff",
};

const logoStyle = {
  cursor: "pointer",
  fontSize: "22px",
};

const navStyle = {
  display: "flex",
  gap: "15px",
};

const btnStyle = {
  padding: "8px 15px",
  backgroundColor: "#fff",
  color: "#000",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};

export default Header;
