import React from "react";
import PageContainer from "../components/layout/PageContainer";
import SubjectsGrid from "../components/home/SubjectsGrid";
import Footer from "../components/layout/Footer";
import SectionNavigator from "../components/common/SectionNavigator";
import "./SubjectsPage.css";

/**
 * SubjectsPage - Página de seleção de matérias
 *
 * Exibe título grande estilo hero e grid com todas as matérias disponíveis.
 * Permite navegação para matérias individuais ou suas sub-matérias.
 */
function SubjectsPage() {
	return (
		<PageContainer className="subjects-page">
			<section className="subjects-hero">
				<h1 className="subjects-hero-title">Matérias</h1>
			</section>
			<section className="subjects-content">
				<h2 className="subjects-content-title">Escolha uma Matéria</h2>
				<SubjectsGrid />
			</section>
			<Footer />
			<SectionNavigator />
		</PageContainer>
	);
}

export default SubjectsPage;
