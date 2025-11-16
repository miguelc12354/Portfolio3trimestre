import { useState } from "react";
import "./ActivityImage.css";

function ActivityImage({ src, alt }) {
	const getFullPath = (path) => {
		if (!path) return `${process.env.PUBLIC_URL}/assets/placeholder.svg`;
		if (path.startsWith("http")) return path;
		return `${process.env.PUBLIC_URL}${path}`;
	};

	const [imageSrc, setImageSrc] = useState(getFullPath(src));
	const [imageError, setImageError] = useState(false);

	const handleImageError = () => {
		if (!imageError) {
			console.warn(`Failed to load image: ${src}. Using placeholder.`);
			setImageSrc(`${process.env.PUBLIC_URL}/assets/placeholder.svg`);
			setImageError(true);
		}
	};

	return (
		<div className="activity-image-container">
			<img src={imageSrc} alt={alt} className="activity-image" onError={handleImageError} loading="lazy" />
		</div>
	);
}

export default ActivityImage;
