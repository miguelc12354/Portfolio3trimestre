import React from "react";
import PageContainer from "../components/layout/PageContainer";
import HeroSection from "../components/home/HeroSection";
import AboutSection from "../components/home/AboutSection";
import PPESection from "../components/home/PPESection";
import CertificatesSection from "../components/home/CertificatesSection";
import Footer from "../components/layout/Footer";
import SectionNavigator from "../components/common/SectionNavigator";
import { getAboutData, getPPEs, getCertificates } from "../config/data";
import "./HomePage.css";

/**
 * HomePage - Página inicial do portfólio
 *
 * Exibe todas as seções principais: Hero, Sobre, PPEs, Certificados
 */
function HomePage() {
	const aboutData = getAboutData();
	const ppes = getPPEs();
	const certificates = getCertificates();

	return (
		<PageContainer className="home-page">
			<HeroSection />
			<AboutSection title={aboutData.title} content={aboutData.content} image={aboutData.image} />
			<PPESection ppes={ppes} />
			<CertificatesSection certificates={certificates} />
			<Footer />
			<SectionNavigator />
		</PageContainer>
	);
}

export default HomePage;
