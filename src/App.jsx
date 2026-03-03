import Login from "./Component/Login/Login";
import WishList from "./Component/WishList/WishList";
import { Routes, Route, NavLink } from "react-router-dom";
import ProtectedRoute from "./Component/ProtectedRoute/ProtectedRoute";

function App() {
  return (
    <div>
      <nav>
        <NavLink to="/Login" style={({ isActive }) => ({
          color: isActive ? "red" : "black",
          display: "inline-block",
          marginRight: "40px",
          fontSize: "20px",
          padding: "8px 16px",

        })}>Login</NavLink>
        <NavLink to="/WishList" style={({ isActive }) => ({
          color: isActive ? "red" : "black",
          display: "inline-block",
          marginRight: "40px",
          fontSize: "20px"
        })}>WishList</NavLink>
      </nav>


      <Routes>
        <Route path="/Login" element={<Login />} />
        <Route path="/WishList" element={
          <ProtectedRoute>
            <WishList />
          </ProtectedRoute>
        }
        />
      </Routes>

    </div>
  );
}

export default App;