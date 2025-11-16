import "./CertificatesSection.css";

function CertificatesSection({ certificates }) {
	if (!certificates || certificates.length === 0) return null;

	return (
		<section className="certificates-section">
			<div className="certificates-container">
				<h2 className="certificates-title">Certificados</h2>
				<div className="certificates-grid">
					{certificates.map((cert, index) => (
						<div key={index} className="certificate-card">
							{cert.image && (
								<div className="certificate-image-wrapper">
									<img src={cert.image} alt={cert.title} className="certificate-image" />
								</div>
							)}
							<div className="certificate-content">
								<h3 className="certificate-title">{cert.title}</h3>
								<p className="certificate-issuer">{cert.issuer}</p>
								{cert.date && <p className="certificate-date">{cert.date}</p>}
								{cert.link && (
									<a
										href={cert.link}
										target="_blank"
										rel="noopener noreferrer"
										className="certificate-link"
									>
										Ver Certificado
									</a>
								)}
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

export default CertificatesSection;
