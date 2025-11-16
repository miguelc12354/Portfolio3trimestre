import "./PPESection.css";

function PPESection({ ppes }) {
	if (!ppes || ppes.length === 0) return null;

	return (
		<section className="ppe-section">
			<div className="ppe-container">
				<h2 className="ppe-title">PPEs - Atividades de Recuperação</h2>
				<div className="ppe-grid">
					{ppes.map((ppe, index) => (
						<div key={index} className="ppe-card">
							{ppe.image && (
								<div className="ppe-image-wrapper">
									<img src={ppe.image} alt={ppe.title} className="ppe-image" />
								</div>
							)}
							<div className="ppe-content">
								<h3 className="ppe-card-title">{ppe.title}</h3>
								<p className="ppe-description">{ppe.description}</p>
								{ppe.links && ppe.links.length > 0 && (
									<div className="ppe-links">
										{ppe.links.map((link, linkIndex) => (
											<a
												key={linkIndex}
												href={link.url}
												target="_blank"
												rel="noopener noreferrer"
												className="ppe-link"
											>
												{link.label}
											</a>
										))}
									</div>
								)}
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

export default PPESection;
