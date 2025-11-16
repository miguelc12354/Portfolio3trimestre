/**
 * Utility functions for the portfolio application
 *
 * ACCESSIBILITY NOTES:
 * - All image paths include fallback to placeholder for better UX
 * - Validation functions ensure data integrity and prevent errors
 * - Alt text should be descriptive and contextual
 * - ARIA labels are used throughout components for screen readers
 * - Focus visible styles are applied globally for keyboard navigation
 * - Color contrast ratios meet WCAG 2.1 Level AA standards
 */

/**
 * Get image path with fallback to placeholder
 * @param {string} imagePath - Path to the image (e.g., "/assets/project.png")
 * @returns {string} - Valid image path or placeholder
 */
export const getImagePath = (imagePath) => {
	if (!imagePath || typeof imagePath !== "string") {
		console.warn("Invalid image path provided, using placeholder");
		return "/assets/placeholder.svg";
	}

	// Return the path as-is since images are in public folder
	// The browser will handle 404s, and we'll use onError in the component
	return imagePath;
};

/**
 * Validate and sanitize activity data
 * @param {Object} activity - Activity object from data.js
 * @returns {Object} - Validated activity with defaults
 */
export const validateActivity = (activity) => {
	if (!activity || typeof activity !== "object") {
		console.error("Invalid activity data provided");
		return {
			title: "Sem título",
			description: "",
			image: "/assets/placeholder.svg",
			badges: [],
			links: [],
		};
	}

	return {
		title: activity.title || "Sem título",
		description: activity.description || "",
		image: activity.image || "/assets/placeholder.svg",
		badges: Array.isArray(activity.badges) ? activity.badges : [],
		links: Array.isArray(activity.links) ? activity.links : [],
	};
};

/**
 * Validate badge data
 * @param {Object} badge - Badge object
 * @returns {Object} - Validated badge with defaults
 */
export const validateBadge = (badge) => {
	if (!badge || typeof badge !== "object") {
		return {
			label: "N/A",
			type: "hab",
			description: "Sem descrição",
		};
	}

	return {
		label: badge.label || "N/A",
		type: badge.type === "comp" || badge.type === "hab" ? badge.type : "hab",
		description: badge.description || "Sem descrição",
	};
};

/**
 * Validate link data
 * @param {Object} link - Link object
 * @returns {Object} - Validated link with defaults
 */
export const validateLink = (link) => {
	if (!link || typeof link !== "object") {
		return null;
	}

	if (!link.url || typeof link.url !== "string") {
		return null;
	}

	return {
		label: link.label || "Link",
		url: link.url,
	};
};

/**
 * Validate trimester data
 * @param {Object} trimester - Trimester object
 * @returns {Object} - Validated trimester with defaults
 */
export const validateTrimester = (trimester) => {
	if (!trimester || typeof trimester !== "object") {
		return {
			name: "Trimestre",
			activities: [],
		};
	}

	return {
		name: trimester.name || "Trimestre",
		activities: Array.isArray(trimester.activities) ? trimester.activities.map(validateActivity) : [],
	};
};

/**
 * Get placeholder image path
 * @returns {string} - Path to placeholder image
 */
export const getPlaceholderImage = () => {
	return "/assets/placeholder.svg";
};
