import "./AboutSection.css";

function AboutSection({ title, content, image }) {
	return (
		<section className="about-section">
			<div className="about-wrapper">
				<h2 className="about-section-title">Sobre Mim</h2>
				<div className="about-container">
					<div className="about-content">
						<h3 className="about-title">{title}</h3>
						<div className="about-text">
							{content.map((paragraph, index) => (
								<p key={index}>{paragraph}</p>
							))}
						</div>
					</div>
					{image && (
						<div className="about-image-wrapper">
							<img src={image} alt="Sobre mim" className="about-image" />
						</div>
					)}
				</div>
			</div>
		</section>
	);
}

export default AboutSection;
