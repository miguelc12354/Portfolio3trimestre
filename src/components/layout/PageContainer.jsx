import "./PageContainer.css";

/**
 * PageContainer Component
 *
 * Wrapper para todas as páginas que aplica padding consistente
 * e z-index apropriado para ficar acima do vídeo de fundo
 * Usa elemento semântico <main> para acessibilidade
 *
 * @param {Object} props
 * @param {ReactNode} props.children - Conteúdo da página
 * @param {string} props.className - Classes CSS adicionais
 * @param {string} props.ariaLabel - Label ARIA opcional para a página
 */
const PageContainer = ({ children, className = "", ariaLabel }) => {
	return (
		<main className={`page-container ${className}`} role="main" aria-label={ariaLabel}>
			{children}
		</main>
	);
};

export default PageContainer;
