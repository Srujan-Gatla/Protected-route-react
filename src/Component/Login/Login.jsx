import { useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate();

    const handleLogin = () => {
        localStorage.setItem("sujan", "123456789");
        navigate("/WishList");
    };

    return (
        <div>
            <h1 className="login" style ={{color: "maroon"}}>Login Page</h1>
            <button onClick={handleLogin} style = {{fontSize: "16px", padding: "8px 16px", borderRadius: "10px", backgroundColor: "green", color: "white"}}>Login bro..</button>
        </div>
    );
}

export default Login;