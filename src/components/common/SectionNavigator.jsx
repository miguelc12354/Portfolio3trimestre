import { useState, useEffect } from "react";
import "./SectionNavigator.css";

function SectionNavigator() {
	const [showUp, setShowUp] = useState(false);
	const [showDown, setShowDown] = useState(true);

	useEffect(() => {
		const handleScroll = () => {
			const scrollTop = window.scrollY;
			const windowHeight = window.innerHeight;
			const documentHeight = document.documentElement.scrollHeight;

			setShowUp(scrollTop > 100);
			setShowDown(scrollTop + windowHeight < documentHeight - 100);
		};

		window.addEventListener("scroll", handleScroll);
		handleScroll();

		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const scrollToNextSection = () => {
		const currentScroll = window.scrollY;
		const windowHeight = window.innerHeight;
		const currentSection = Math.round(currentScroll / windowHeight);
		const threshold = 50;
		const distanceFromSection = Math.abs(currentScroll - currentSection * windowHeight);

		let nextSection;
		if (distanceFromSection < threshold) {
			nextSection = (currentSection + 1) * windowHeight;
		} else {
			nextSection = Math.ceil(currentScroll / windowHeight) * windowHeight;
		}

		window.scrollTo({
			top: nextSection,
			behavior: "smooth",
		});
	};

	const scrollToPrevSection = () => {
		const currentScroll = window.scrollY;
		const windowHeight = window.innerHeight;
		const currentSection = Math.round(currentScroll / windowHeight);
		const threshold = 50;
		const distanceFromSection = Math.abs(currentScroll - currentSection * windowHeight);

		let prevSection;
		if (distanceFromSection < threshold && currentSection > 0) {
			prevSection = (currentSection - 1) * windowHeight;
		} else {
			prevSection = Math.floor(currentScroll / windowHeight) * windowHeight;
		}

		window.scrollTo({
			top: Math.max(0, prevSection),
			behavior: "smooth",
		});
	};

	return (
		<div className="section-navigator">
			{showUp && (
				<button
					className="nav-button nav-button-up"
					onClick={scrollToPrevSection}
					aria-label="Ir para seção anterior"
				>
					<i className="fa-solid fa-chevron-up"></i>
				</button>
			)}
			{showDown && (
				<button
					className="nav-button nav-button-down"
					onClick={scrollToNextSection}
					aria-label="Ir para próxima seção"
				>
					<i className="fa-solid fa-chevron-down"></i>
				</button>
			)}
		</div>
	);
}

export default SectionNavigator;
