import { validateLink } from "../../utils/helpers";
import "./ActivityLinks.css";

/**
 * ActivityLinks - Lista de links da atividade com ícones
 *
 * Props:
 * - links: Array<{label: string, url: string}>
 *
 * Exibe links externos com ícones FontAwesome
 * Abre em nova aba com rel="noopener noreferrer"
 * Aplica hover underline effect
 * Inclui validação de dados com fallbacks
 * Acessível com ARIA labels e navegação por teclado
 */
function ActivityLinks({ links = [] }) {
	if (!links || links.length === 0) {
		return null;
	}

	// Validate and filter out invalid links
	const validLinks = links.map(validateLink).filter((link) => link !== null);

	if (validLinks.length === 0) {
		return null;
	}

	return (
		<div className="activity-links">
			{validLinks.map((link, index) => (
				<a
					key={index}
					href={link.url}
					target="_blank"
					rel="noopener noreferrer"
					className="activity-link"
					aria-label={`${link.label} (abre em nova aba)`}
				>
					<i className="fas fa-external-link-alt activity-link-icon" aria-hidden="true"></i>
					<span className="activity-link-label">{link.label}</span>
				</a>
			))}
		</div>
	);
}

export default ActivityLinks;
