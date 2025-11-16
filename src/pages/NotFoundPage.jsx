import React from "react";
import { useNavigate } from "react-router-dom";
import PageContainer from "../components/layout/PageContainer";
import "./NotFoundPage.css";

/**
 * NotFoundPage - Página 404
 *
 * Exibida quando o usuário acessa uma rota que não existe.
 * Mantém o header e vídeo de fundo para consistência visual.
 */
function NotFoundPage() {
	const navigate = useNavigate();

	return (
		<PageContainer className="not-found-page">
			<div className="not-found-content">
				<h1 className="not-found-title">404</h1>
				<h2 className="not-found-subtitle">Página não encontrada</h2>
				<p className="not-found-description">A página que você está procurando não existe ou foi movida.</p>
				<button className="back-home-button" onClick={() => navigate("/")}>
					Voltar para o Início
				</button>
			</div>
		</PageContainer>
	);
}

export default NotFoundPage;
