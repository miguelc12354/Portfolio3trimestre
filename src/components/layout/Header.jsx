import { Link } from "react-router-dom";
import NavLink from "../common/NavLink";
import { getNavigationItems } from "../../config/data";
import "./Header.css";

const Header = ({ navItems }) => {
	const navigationItems = navItems || getNavigationItems();

	return (
		<header className="header">
			<nav className="header-nav" aria-label="Navegação principal">
				<Link to="/" className="header-logo" aria-label="Página inicial">
					<span className="logo-text">Home</span>
				</Link>

				<ul className="nav-list">
					{navigationItems.map((item, index) => (
						<li key={index} className="nav-item">
							<NavLink type={item.type} to={item.path}>
								{item.label}
							</NavLink>
						</li>
					))}
				</ul>
			</nav>
		</header>
	);
};

export default Header;
