import Tippy from "@tippyjs/react";
import "tippy.js/dist/tippy.css";
import "./BadgeTooltip.css";

/**
 * BadgeTooltip - Wrapper do Tippy.js para badges
 *
 * Props:
 * - content: string - Texto do tooltip
 * - children: ReactNode - Elemento que receberá o tooltip
 *
 * Configura Tippy.js com tema dark e animação fade
 */
function BadgeTooltip({ content, children }) {
	return (
		<Tippy content={content} theme="dark" animation="fade" arrow={true} placement="top" duration={[200, 150]}>
			{children}
		</Tippy>
	);
}

export default BadgeTooltip;
