import { useEffect, useState } from "react";
import Header from "../../components/header";
import { useAuth } from "../../hooks/useAuth";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import "../produtos/styles.css";

interface Produto 
{
    id: number;
    title: string;
    thumbnail: string;
}

interface ProdutosResponse 
{
    products: Produto[];
}

export default function Produtos() 
{
    const { accessToken } = useAuth();
    const [produtos, setProdutos] = useState<Produto[]>([]);
    const navigate = useNavigate();

    async function getProdutos() 
    {
        try 
        {
            const response = await api.get<ProdutosResponse>("/products", {
                headers: 
                {
                    Authorization: accessToken,
                },
            });

            setProdutos(response.data.products);
        } 
        catch (error) 
        {
            console.error(error);
            if(accessToken)
            {
                alert("Aconteceu um erro ao buscar os produtos");
            }
        }
    }

    useEffect(() => { 
        getProdutos(); 
    }, []);
    
    useEffect(() => { 
        if(!accessToken)    
        {
            navigate("/");
        }
    }, []);

    return (
        <div>
            <Header />
            <main className="produtos_page">
                <h1>Produtos</h1>
                <div className="lista_produtos">
                    {
                        produtos.map((produto) => (
                            <Link   key={produto.id}
                                    to={`/produtos/produto/${produto.id}`}
                                    className="link_produto">
                                    <div className="card_produto">
                                        <img
                                            src={produto.thumbnail}
                                            alt={produto.title}/>
                                        <p>
                                            {produto.title}
                                        </p>
                                    </div>
                            </Link>
                        ))
                    }
                </div>
            </main>
        </div>
    );
}
