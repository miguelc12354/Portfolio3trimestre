import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import VideoBackground from "./components/layout/VideoBackground";
import Header from "./components/layout/Header";
import HomePage from "./pages/HomePage";
import SubjectsPage from "./pages/SubjectsPage";
import SubjectDetailPage from "./pages/SubjectDetailPage";
import NotFoundPage from "./pages/NotFoundPage";
import { getNavigationItems } from "./config/data";

/**
 * App - Componente principal da aplicação
 *
 * Configura React Router com todas as rotas:
 * - / : HomePage (Hero Section)
 * - /materias : SubjectsPage (Grid de matérias)
 * - /materias/:subjectId : SubjectDetailPage (Matéria ou seleção de sub-matérias)
 * - /materias/:subjectId/:subSubjectId : SubjectDetailPage (Sub-matéria específica)
 * - * : NotFoundPage (404)
 */
function App() {
	const navigationItems = getNavigationItems();

	return (
		<BrowserRouter>
			<VideoBackground />
			<Header navItems={navigationItems} />
			<Routes>
				<Route path="/" element={<HomePage />} />
				<Route path="/materias" element={<SubjectsPage />} />
				<Route path="/materias/:subjectId" element={<SubjectDetailPage />} />
				<Route path="/materias/:subjectId/:subSubjectId" element={<SubjectDetailPage />} />
				<Route path="*" element={<NotFoundPage />} />
			</Routes>
		</BrowserRouter>
	);
}

export default App;
