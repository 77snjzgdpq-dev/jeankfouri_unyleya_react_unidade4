import { useState } from "react";
import "./styles.css"
import api from "../../services/api";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth"

interface ResponseData 
{
    firstName: string;
    email: string;
    accessToken: string;
}

export default function Logar() 
{
    const navigate = useNavigate();
    const [password, SetPassword] = useState("");
    const [username, setUsername] = useState("");
    const {setUserName, setEmail, setAccessToken} = useAuth();

    async function logar(event: React.FormEvent<HTMLFormElement>)
    {
        event.preventDefault();
        
        try 
        {
            const response = await api.post<ResponseData>("/auth/login",{
                username: username,
                password: password,
                expiresInMins: 60
            });

            setUserName(response.data.firstName);
            setEmail(response.data.email);
            setAccessToken(response.data.accessToken)
            navigate("/produtos");
        } 
        catch (error) 
        {
            alert("Erro ao fazer o login, tente novamente.");
        }
    }

    return  (
        <div className="login_page">
            <form onSubmit={logar} className="login_box">
                <input  placeholder="Usuário" 
                        value={username} 
                        onChange={(event) => setUsername(event.target.value)} />
                <input  placeholder="Senha" 
                        value={password} 
                        onChange={(event) => SetPassword(event.target.value)} />
                <button type="submit">Entrar</button>
            </form>
        </div>
    );
}