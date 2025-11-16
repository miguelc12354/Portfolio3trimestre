import { useNavigate } from "react-router-dom";
import SubjectCard from "../subjects/SubjectCard";
import { portfolioData } from "../../config/data";
import "./SubjectsGrid.css";

/**
 * SubjectsGrid - Grid de seleção de matérias
 *
 * Exibe todas as matérias disponíveis em um grid responsivo.
 * Permite navegação para matérias individuais ou suas sub-matérias.
 * Layout: 3 colunas (desktop), 2 colunas (tablet), 1 coluna (mobile)
 * Acessível com estrutura semântica e ARIA labels
 */
function SubjectsGrid() {
	const navigate = useNavigate();

	const handleSubjectClick = (subject) => {
		// Navega para a rota da matéria
		// Se tiver sub-matérias, a página de detalhe mostrará opções
		navigate(subject.route);
	};

	return (
		<section className="subjects-grid" aria-label="Seleção de matérias">
			{portfolioData.subjects.map((subject) => (
				<SubjectCard
					key={subject.id}
					name={subject.name}
					icon={subject.icon}
					hasSubSubjects={!!subject.subSubjects}
					subSubjectsCount={subject.subSubjects?.length || 0}
					onClick={() => handleSubjectClick(subject)}
				/>
			))}
		</section>
	);
}

export default SubjectsGrid;
