import "./SubjectCard.css";

/**
 * SubjectCard - Card individual de matéria
 *
 * Exibe informações de uma matéria com ícone Font Awesome, nome e indicador de sub-matérias.
 * Aplica hover effects e transições suaves.
 * Acessível com navegação por teclado e ARIA labels
 *
 * @param {Object} props
 * @param {string} props.name - Nome da matéria
 * @param {string} props.icon - Classes do Font Awesome (ex: "fa-solid fa-flask")
 * @param {boolean} props.hasSubSubjects - Indica se a matéria tem sub-matérias
 * @param {number} props.subSubjectsCount - Número de sub-matérias (se aplicável)
 * @param {Function} props.onClick - Callback ao clicar no card
 */
function SubjectCard({ name, icon, hasSubSubjects, subSubjectsCount, onClick }) {
	const handleKeyDown = (e) => {
		if (e.key === "Enter" || e.key === " ") {
			e.preventDefault();
			onClick();
		}
	};

	const ariaLabel = hasSubSubjects
		? `${name} - Contém ${subSubjectsCount} sub-matéria${subSubjectsCount !== 1 ? "s" : ""}`
		: name;

	return (
		<div
			className="subject-card"
			onClick={onClick}
			onKeyDown={handleKeyDown}
			role="button"
			tabIndex={0}
			aria-label={ariaLabel}
		>
			<i className={`subject-card__icon ${icon}`} aria-hidden="true"></i>
			<h2 className="subject-card__name">{name}</h2>
			{hasSubSubjects && (
				<span className="subject-card__indicator" aria-hidden="true">
					{subSubjectsCount} sub-matéria{subSubjectsCount !== 1 ? "s" : ""}
				</span>
			)}
		</div>
	);
}

export default SubjectCard;
