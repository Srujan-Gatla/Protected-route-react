import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
    const isLoggedIn = localStorage.getItem("userToken");


    if (!isLoggedIn) {
        navigate("/login");

    }

    return children;


}


export default ProtectedRoute;