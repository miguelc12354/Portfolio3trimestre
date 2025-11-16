import "./Button.css";

const Button = ({
	variant = "primary",
	onClick,
	children,
	className = "",
	type = "button",
	disabled = false,
	ariaLabel,
	...props
}) => {
	const buttonClass = `button button--${variant} ${className}`.trim();

	return (
		<button
			type={type}
			className={buttonClass}
			onClick={onClick}
			disabled={disabled}
			aria-label={ariaLabel}
			{...props}
		>
			{children}
		</button>
	);
};

export default Button;
