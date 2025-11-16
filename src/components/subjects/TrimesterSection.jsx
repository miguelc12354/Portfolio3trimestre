import ActivityCard from "../activities/ActivityCard";
import { validateActivity } from "../../utils/helpers";
import "./TrimesterSection.css";

/**
 * TrimesterSection - Seção individual de um trimestre
 *
 * Props:
 * - trimesterName: string (ex: "Primeiro Trimestre")
 * - activities: Array de atividades do trimestre
 *
 * Exibe o título do trimestre e os cards de atividades
 * Inclui validação de dados com fallbacks
 * Acessível com ARIA labels e estrutura semântica
 */
function TrimesterSection({ trimesterName, activities }) {
	// Validate activities
	const validActivities = Array.isArray(activities) ? activities.map(validateActivity) : [];
	const sectionId = `trimester-${trimesterName.replace(/\s+/g, "-").toLowerCase()}`;

	return (
		<section className="trimester-section" aria-labelledby={sectionId}>
			<h2 id={sectionId} className="trimester-title">
				{trimesterName}
			</h2>

			<div className="trimester-content">
				{validActivities.length > 0 ? (
					<div className="activities-list" role="list" aria-label={`Atividades do ${trimesterName}`}>
						{validActivities.map((activity, index) => (
							<ActivityCard key={`${activity.title}-${index}`} activity={activity} />
						))}
					</div>
				) : (
					<p className="no-activities" role="status">
						Nenhuma atividade cadastrada neste trimestre.
					</p>
				)}
			</div>
		</section>
	);
}

export default TrimesterSection;
