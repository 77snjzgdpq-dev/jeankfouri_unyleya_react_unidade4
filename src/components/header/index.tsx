import "./styles.css"
import { useAuth } from "../../hooks/useAuth"
import { useNavigate } from "react-router-dom";

export default function Header() 
{
    const  navigate = useNavigate();
    const { username,  email, logout} = useAuth();

    function  handlerlogout()
    {
        logout();
        navigate("/");
    }  

    return (
        <div className="container_header">
            <h1>
                Loginha do tio Zé
            </h1>
            <div className="container_info_header">
                <span>
                    {username} ({ email })
                </span>
                <button onClick={handlerlogout}>
                    Sair
                </button>
            </div>
        </div>
    );
} 