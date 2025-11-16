import { getPersonalInfo } from "../../config/data";
import "./HeroSection.css";

function HeroSection() {
	const { name, description, profileImage } = getPersonalInfo();

	return (
		<section className="hero-section" aria-label="Introdução">
			<div className="hero-image-container">
				<img src={profileImage} alt={`Foto de perfil de ${name}`} className="hero-image" />
			</div>
			<div className="hero-content">
				<h1 className="hero-title">{name}</h1>
				<p className="hero-description">{description}</p>
			</div>
		</section>
	);
}

export default HeroSection;
