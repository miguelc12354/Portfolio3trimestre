import "./Footer.css";

function Footer() {
	const currentYear = new Date().getFullYear();

	return (
		<footer className="footer">
			<div className="footer-container">
				<p className="footer-text">© {currentYear} Portfólio Acadêmico. Todos os direitos reservados.</p>
			</div>
		</footer>
	);
}

export default Footer;
