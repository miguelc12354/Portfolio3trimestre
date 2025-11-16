import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import PageContainer from "../components/layout/PageContainer";
import TrimesterContainer from "../components/subjects/TrimesterContainer";
import Footer from "../components/layout/Footer";
import SectionNavigator from "../components/common/SectionNavigator";
import { getSubjectById, getSubSubjectById } from "../config/data";
import "./SubjectDetailPage.css";

/**
 * SubjectDetailPage - Página de detalhes de matéria ou sub-matéria
 *
 * Exibe:
 * - Se apenas subjectId: lista de sub-matérias (se existirem) ou trimestres
 * - Se subjectId + subSubjectId: trimestres da sub-matéria
 *
 * Usa TrimesterContainer para exibir os três trimestres com suas atividades.
 */
function SubjectDetailPage() {
	const { subjectId, subSubjectId } = useParams();
	const navigate = useNavigate();

	// Buscar dados da matéria
	const subject = getSubjectById(subjectId);

	if (!subject) {
		return (
			<PageContainer className="subject-detail-page">
				<div className="error-message">
					<h1>Matéria não encontrada</h1>
					<button onClick={() => navigate("/materias")}>Voltar para Matérias</button>
				</div>
			</PageContainer>
		);
	}

	// Se tem subSubjectId, buscar sub-matéria
	let currentData = subject;
	if (subSubjectId) {
		const subSubject = getSubSubjectById(subjectId, subSubjectId);
		if (!subSubject) {
			return (
				<PageContainer className="subject-detail-page">
					<div className="error-message">
						<h1>Sub-matéria não encontrada</h1>
						<button onClick={() => navigate(`/materias/${subjectId}`)}>Voltar para {subject.name}</button>
					</div>
				</PageContainer>
			);
		}
		currentData = subSubject;
	}

	// Se a matéria tem sub-matérias e não foi selecionada uma específica,
	// mostrar seleção de sub-matérias
	if (subject.subSubjects && !subSubjectId) {
		return (
			<PageContainer className="subject-detail-page">
				<section className="subject-hero">
					<h1 className="subject-hero-title">{subject.name}</h1>
				</section>
				<section className="subject-content">
					<h2 className="subject-content-title">Selecione uma Sub-matéria</h2>
					<div className="subsubjects-grid">
						{subject.subSubjects.map((subSubject) => (
							<div
								key={subSubject.id}
								className="subsubject-card"
								onClick={() => navigate(subSubject.route)}
							>
								<h2 className="subsubject-name">{subSubject.name}</h2>
							</div>
						))}
					</div>
				</section>
				<Footer />
				<SectionNavigator />
			</PageContainer>
		);
	}

	// Mostrar trimestres usando TrimesterContainer
	return (
		<PageContainer className="subject-detail-page">
			<section className="subject-hero">
				<h1 className="subject-hero-title">{currentData.name}</h1>
			</section>
			<section className="subject-content">
				<h2 className="subject-content-title">Atividades por Trimestre</h2>
				<TrimesterContainer trimesters={currentData.trimesters} />
			</section>
			<Footer />
			<SectionNavigator />
		</PageContainer>
	);
}

export default SubjectDetailPage;
