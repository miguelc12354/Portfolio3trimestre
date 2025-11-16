import { memo } from "react";
import ActivityImage from "./ActivityImage";
import ActivityBadge from "./ActivityBadge";
import ActivityLinks from "./ActivityLinks";
import { validateActivity } from "../../utils/helpers";
import "./ActivityCard.css";

/**
 * ActivityCard - Card completo de atividade
 *
 * Props:
 * - activity: {
 *     title: string,
 *     description: string,
 *     image: string,
 *     badges: Array<{label, type, description}>,
 *     links: Array<{label, url}>
 *   }
 *
 * Exibe imagem, título, descrição, badges e links da atividade
 * Aplica tema escuro com efeito de elevação no hover
 * Inclui validação de dados com fallbacks
 * Otimizado com React.memo para evitar re-renders desnecessários
 */
function ActivityCard({ activity }) {
	// Validate activity data with fallbacks
	const validatedActivity = validateActivity(activity);
	const { title, description, image, badges, links } = validatedActivity;

	return (
		<article
			className="activity-card"
			aria-labelledby={`activity-title-${title.replace(/\s+/g, "-").toLowerCase()}`}
		>
			<ActivityImage src={image} alt={`Captura de tela do projeto ${title}`} />

			<div className="activity-card-content">
				<h3 id={`activity-title-${title.replace(/\s+/g, "-").toLowerCase()}`} className="activity-card-title">
					{title}
				</h3>
				<p className="activity-card-description">{description}</p>

				{badges.length > 0 && (
					<div className="activity-badges" role="list" aria-label="Competências e habilidades do projeto">
						{badges.map((badge, index) => (
							<ActivityBadge key={`${badge.label}-${index}`} badge={badge} />
						))}
					</div>
				)}

				{links.length > 0 && (
					<nav aria-label={`Links relacionados ao projeto ${title}`}>
						<ActivityLinks links={links} />
					</nav>
				)}
			</div>
		</article>
	);
}

// Memoize component to prevent unnecessary re-renders
export default memo(ActivityCard);
