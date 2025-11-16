import { Link } from "react-router-dom";
import "./NavLink.css";

/**
 * NavLink Component
 *
 * Link reutilizável que diferencia entre navegação interna (React Router)
 * e links externos (nova aba)
 * Acessível com ARIA labels apropriados
 *
 * @param {Object} props
 * @param {'internal' | 'external'} props.type - Tipo de link
 * @param {string} props.to - URL ou caminho de destino
 * @param {ReactNode} props.children - Conteúdo do link
 * @param {string} props.className - Classes CSS adicionais
 */
const NavLink = ({ type, to, children, className = "" }) => {
	const baseClassName = `nav-link ${className}`;

	// Link interno usando React Router
	if (type === "internal") {
		return (
			<Link to={to} className={baseClassName}>
				{children}
			</Link>
		);
	}

	// Link externo abrindo em nova aba
	return (
		<a
			href={to}
			className={baseClassName}
			target="_blank"
			rel="noopener noreferrer"
			aria-label={`${children} (abre em nova aba)`}
		>
			{children}
		</a>
	);
};

export default NavLink;
