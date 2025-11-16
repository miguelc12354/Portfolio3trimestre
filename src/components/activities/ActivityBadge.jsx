import BadgeTooltip from "./BadgeTooltip";
import { validateBadge } from "../../utils/helpers";
import "./ActivityBadge.css";

/**
 * ActivityBadge - Badge individual com tooltip
 *
 * Props:
 * - badge: {
 *     label: string,
 *     type: 'hab' | 'comp',
 *     description: string
 *   }
 *
 * Exibe badge com cores diferentes para tipo "hab" (#4A90E2) e "comp" (#E24A4A)
 * Mostra tooltip com descrição completa ao hover
 * Inclui validação de dados com fallbacks
 * Acessível com ARIA labels e navegação por teclado
 */
function ActivityBadge({ badge }) {
	const validatedBadge = validateBadge(badge);
	const { label, type, description } = validatedBadge;

	const badgeTypeLabel = type === "hab" ? "Habilidade" : "Competência";

	return (
		<BadgeTooltip content={description}>
			<span
				className={`activity-badge badge-${type}`}
				role="listitem"
				aria-label={`${badgeTypeLabel} ${label}: ${description}`}
				tabIndex="0"
			>
				{label}
			</span>
		</BadgeTooltip>
	);
}

export default ActivityBadge;
