import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import api from "../../services/api";
import Header from "../../components/header";
import "../produtos/produto.css";

interface Produto 
{
  id: number;
  title: string;
  thumbnail: string;
}

export default function Produto() 
{
  const { id } = useParams();
  const [produto, setProduto] = useState<Produto | null>(null);
  const { accessToken } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!accessToken) {
      navigate("/");
    }

    if (id) 
    {
      api.get<Produto>(`/products/${id}`, {
        headers: 
        {
          Authorization: accessToken,
        },
      })
      .then(response => {
        setProduto(response.data);
      })
      .catch(() => {
        if(accessToken)
        {
          alert("Erro ao buscar o produto");
        }
      });
    }
  }, [id, accessToken]);

  if (!produto) {
    return <p>Carregando...</p>;
  }

  return (
    <div>
      <Header />
        <main className="detalhe_page">
          <h1>Produto</h1>
          <button className="btn_voltar"
                  onClick={() => navigate("/produtos")}>
                  Voltar para produtos
          </button>
          <div className="card_detalhe">
            <h2>
              {produto.title}
            </h2>
            <img  src={produto.thumbnail} 
                  alt={produto.title} />
          </div>
        </main>
    </div>
  );
}
