import TrimesterSection from "./TrimesterSection";
import { validateTrimester } from "../../utils/helpers";
import "./TrimesterContainer.css";

/**
 * TrimesterContainer - Container principal dos três trimestres
 *
 * Props:
 * - trimesters: Array de objetos trimestre com { name, activities }
 *
 * Layout responsivo:
 * - Desktop: 3 colunas (um trimestre por coluna)
 * - Mobile: stack vertical
 * Inclui validação de dados com fallbacks
 * Acessível com estrutura semântica apropriada
 */
function TrimesterContainer({ trimesters }) {
	// Validate trimesters
	const validTrimesters = Array.isArray(trimesters) ? trimesters.map(validateTrimester) : [];

	if (validTrimesters.length === 0) {
		return (
			<div className="trimester-container" role="region" aria-label="Trimestres">
				<p className="no-trimesters" role="status">
					Nenhum trimestre disponível.
				</p>
			</div>
		);
	}

	return (
		<div className="trimester-container" role="region" aria-label="Trimestres acadêmicos">
			{validTrimesters.map((trimester, index) => (
				<TrimesterSection
					key={`${trimester.name}-${index}`}
					trimesterName={trimester.name}
					activities={trimester.activities}
				/>
			))}
		</div>
	);
}

export default TrimesterContainer;
