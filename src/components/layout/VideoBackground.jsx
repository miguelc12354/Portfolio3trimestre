import { useState } from "react";
import "./VideoBackground.css";

const VideoBackground = () => {
	const [videoError, setVideoError] = useState(false);

	const handleVideoError = () => {
		console.warn("Video background failed to load. Using fallback background.");
		setVideoError(true);
	};

	return (
		<div className="video-background" aria-hidden="true">
			{!videoError ? (
				<video
					autoPlay
					loop
					muted
					playsInline
					onError={handleVideoError}
					className="video-background__video"
					aria-label="Vídeo decorativo de fundo"
				>
					<source src="/assets/bg.mp4" type="video/mp4" />
					Seu navegador não suporta a tag de vídeo.
				</video>
			) : (
				<div className="video-background__fallback" role="presentation" />
			)}
		</div>
	);
};

export default VideoBackground;
