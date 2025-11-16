/**
 * Portfolio Data Configuration
 *
 * Modifique este arquivo para atualizar conteúdo sem alterar componentes React.
 */

export const portfolioData = {
	// ============================================
	// INFORMAÇÕES PESSOAIS
	// ============================================
	// Dados exibidos na Hero Section da página inicial
	personal: {
		name: "Seu Nome",
		description: "Estudante de Desenvolvimento de Sistemas | Apaixonado por tecnologia e inovação",
		profileImage: "/assets/profile.png", // Adicione sua foto de perfil aqui
	},

	// ============================================
	// SEÇÃO SOBRE MIM
	// ============================================
	about: {
		title: "Miguelito",
		content: [
			"Sou estudante de Desenvolvimento de Sistemas, apaixonado por tecnologia e sempre em busca de novos desafios. Meu objetivo é criar soluções inovadoras que façam a diferença.",
			"Durante minha jornada acadêmica, desenvolvi projetos em diversas áreas, desde desenvolvimento web até IoT e banco de dados. Cada projeto me ensinou algo novo e me motivou a continuar aprendendo.",
			"Este portfólio reúne meus principais trabalhos e conquistas ao longo do curso técnico.",
		], // Cada parágrafo
		image: "/assets/profile.png",
	},

	// ============================================
	// PPEs - ATIVIDADES DE RECUPERAÇÃO
	// ============================================
	ppes: [
		{
			title: "PPE - Desenvolvimento Web",
			description: "Atividade de recuperação focada em HTML, CSS e JavaScript básico",
			image: "/assets/profile.png",
			links: [
				{
					label: "Ver Projeto",
					url: "https://github.com/exemplo/ppe-web",
				},
			],
		},
		{
			title: "PPE - Lógica de Programação",
			description: "Exercícios de algoritmos e estruturas de dados",
			image: "/assets/profile.png",
			links: [
				{
					label: "Repositório",
					url: "https://github.com/exemplo/ppe-logica",
				},
			],
		},
	],

	// ============================================
	// CERTIFICADOS
	// ============================================
	certificates: [
		{
			title: "Certificado de Conclusão - Curso de JavaScript",
			issuer: "Plataforma de Ensino",
			date: "2024",
			image: "/assets/profile.png",
			link: "https://exemplo.com/certificado/javascript",
		},
		{
			title: "Certificado - Workshop de React",
			issuer: "Instituição de Ensino",
			date: "2024",
			image: "/assets/profile.png",
			link: "https://exemplo.com/certificado/react",
		},
		{
			title: "Certificado - Banco de Dados SQL",
			issuer: "Plataforma Online",
			date: "2023",
			image: "/assets/profile.png",
			link: "https://exemplo.com/certificado/sql",
		},
	],

	// ============================================
	// NAVEGAÇÃO DO HEADER
	// ============================================
	// Links exibidos no header principal
	// type: 'internal' usa React Router, 'external' abre em nova aba
	navigation: [
		{
			label: "Início",
			type: "internal",
			path: "/",
		},
		{
			label: "Matérias",
			type: "internal",
			path: "/materias",
		},
		{
			label: "GitHub",
			type: "external",
			path: "https://github.com/seu-usuario",
		},
		{
			label: "LinkedIn",
			type: "external",
			path: "https://linkedin.com/in/seu-perfil",
		},
	],

	// ============================================
	// MATÉRIAS E ATIVIDADES
	// ============================================
	// Estrutura principal do portfólio acadêmico
	subjects: [
		// ----------------------------------------
		// CIÊNCIAS DA NATUREZA
		// ----------------------------------------
		{
			id: "natureza",
			name: "Ciências da Natureza",
			icon: "fa-solid fa-flask",
			route: "/materias/natureza",
			trimesters: [
				{
					name: "Primeiro Trimestre",
					activities: [
						{
							title: "Experimento de Física - Movimento Retilíneo",
							description: "Análise experimental do movimento retilíneo uniforme e uniformemente variado",
							image: "/assets/profile.png",
							badges: [
								{
									label: "H1",
									type: "hab",
									description:
										"Habilidade 1: Compreender fenômenos físicos através da experimentação",
								},
								{
									label: "C1",
									type: "comp",
									description: "Competência 1: Análise e interpretação de dados experimentais",
								},
							],
							links: [
								{
									label: "Relatório Completo",
									url: "https://docs.google.com/document/exemplo1",
								},
							],
						},
					],
				},
				{
					name: "Segundo Trimestre",
					activities: [
						{
							title: "Projeto de Química - Reações Ácido-Base",
							description: "Estudo prático de reações de neutralização e indicadores de pH",
							image: "/assets/profile.png",
							badges: [
								{
									label: "H2",
									type: "hab",
									description: "Habilidade 2: Realizar experimentos químicos com segurança",
								},
								{
									label: "C2",
									type: "comp",
									description: "Competência 2: Compreensão de processos químicos",
								},
							],
							links: [
								{
									label: "Apresentação",
									url: "https://slides.google.com/exemplo1",
								},
							],
						},
					],
				},
				{
					name: "Terceiro Trimestre",
					activities: [],
				},
			],
		},

		// ----------------------------------------
		// CIÊNCIAS HUMANAS
		// ----------------------------------------
		{
			id: "humanas",
			name: "Ciências Humanas",
			icon: "fa-solid fa-book",
			route: "/materias/humanas",
			trimesters: [
				{
					name: "Primeiro Trimestre",
					activities: [
						{
							title: "Análise Histórica - Revolução Industrial",
							description: "Estudo dos impactos sociais e econômicos da Revolução Industrial",
							image: "/assets/profile.png",
							badges: [],
							links: [
								{
									label: "Trabalho Escrito",
									url: "https://docs.google.com/document/exemplo2",
								},
							],
						},
					],
				},
				{
					name: "Segundo Trimestre",
					activities: [],
				},
				{
					name: "Terceiro Trimestre",
					activities: [],
				},
			],
		},

		// ----------------------------------------
		// LINGUAGENS
		// ----------------------------------------
		{
			id: "linguagens",
			name: "Linguagens",
			icon: "fa-solid fa-language",
			route: "/materias/linguagens",
			trimesters: [
				{
					name: "Primeiro Trimestre",
					activities: [
						{
							title: "Produção Textual - Artigo de Opinião",
							description: "Desenvolvimento de artigo argumentativo sobre tecnologia e sociedade",
							image: "/assets/profile.png",
							badges: [
								{
									label: "H4",
									type: "hab",
									description: "Habilidade 4: Produzir textos argumentativos coerentes",
								},
								{
									label: "C4",
									type: "comp",
									description: "Competência 4: Domínio da norma culta da língua",
								},
							],
							links: [
								{
									label: "Artigo Completo",
									url: "https://docs.google.com/document/exemplo3",
								},
							],
						},
					],
				},
				{
					name: "Segundo Trimestre",
					activities: [],
				},
				{
					name: "Terceiro Trimestre",
					activities: [],
				},
			],
		},

		// ----------------------------------------
		// MATEMÁTICA
		// ----------------------------------------
		{
			id: "matematica",
			name: "Matemática",
			icon: "fa-solid fa-calculator",
			route: "/materias/matematica",
			trimesters: [
				{
					name: "Primeiro Trimestre",
					activities: [
						{
							title: "Projeto de Geometria Analítica",
							description: "Aplicação de conceitos de geometria analítica em problemas práticos",
							image: "/assets/profile.png",
							badges: [
								{
									label: "H5",
									type: "hab",
									description: "Habilidade 5: Resolver problemas utilizando geometria analítica",
								},
								{
									label: "C5",
									type: "comp",
									description: "Competência 5: Raciocínio lógico-matemático",
								},
							],
							links: [
								{
									label: "Resolução de Exercícios",
									url: "https://docs.google.com/document/exemplo4",
								},
							],
						},
					],
				},
				{
					name: "Segundo Trimestre",
					activities: [],
				},
				{
					name: "Terceiro Trimestre",
					activities: [],
				},
			],
		},

		// ----------------------------------------
		// TÉCNICO (com sub-matérias)
		// ----------------------------------------
		{
			id: "tecnico",
			name: "Técnico",
			icon: "fa-solid fa-laptop-code",
			route: "/materias/tecnico",
			// Sub-matérias específicas do curso técnico
			subSubjects: [
				// ========================================
				// MODELAGEM DE SISTEMAS
				// ========================================
				{
					id: "modelagem",
					name: "Modelagem de Sistemas",
					route: "/materias/tecnico/modelagem",
					trimesters: [
						{
							name: "Primeiro Trimestre",
							activities: [
								{
									title: "Diagrama UML - Sistema de Biblioteca",
									description:
										"Modelagem completa de um sistema de gerenciamento de biblioteca usando diagramas UML",
									image: "/assets/profile.png",
									badges: [
										{
											label: "H10",
											type: "hab",
											description: "Habilidade 10: Modelar sistemas utilizando UML",
										},
										{
											label: "H11",
											type: "hab",
											description: "Habilidade 11: Identificar requisitos de software",
										},
										{
											label: "C10",
											type: "comp",
											description: "Competência 10: Análise e design de sistemas",
										},
									],
									links: [
										{
											label: "Ver Diagramas",
											url: "https://drive.google.com/exemplo-uml",
										},
										{
											label: "Documentação",
											url: "https://docs.google.com/document/exemplo-modelagem",
										},
									],
								},
								{
									title: "Casos de Uso - Sistema E-commerce",
									description:
										"Levantamento e documentação de casos de uso para plataforma de vendas online",
									image: "/assets/profile.png",
									badges: [
										{
											label: "H11",
											type: "hab",
											description: "Habilidade 11: Identificar requisitos de software",
										},
										{
											label: "C11",
											type: "comp",
											description: "Competência 11: Documentação técnica",
										},
									],
									links: [
										{
											label: "Documento de Requisitos",
											url: "https://docs.google.com/document/exemplo-requisitos",
										},
									],
								},
							],
						},
						{
							name: "Segundo Trimestre",
							activities: [
								{
									title: "Diagrama de Classes - Sistema Bancário",
									description: "Modelagem orientada a objetos de um sistema bancário completo",
									image: "/assets/profile.png",
									badges: [
										{
											label: "H10",
											type: "hab",
											description: "Habilidade 10: Modelar sistemas utilizando UML",
										},
										{
											label: "H12",
											type: "hab",
											description: "Habilidade 12: Aplicar conceitos de orientação a objetos",
										},
										{
											label: "C10",
											type: "comp",
											description: "Competência 10: Análise e design de sistemas",
										},
									],
									links: [
										{
											label: "Diagrama Completo",
											url: "https://drive.google.com/exemplo-classes",
										},
									],
								},
							],
						},
						{
							name: "Terceiro Trimestre",
							activities: [],
						},
					],
				},

				// ========================================
				// IOT (Internet das Coisas)
				// ========================================
				{
					id: "iot",
					name: "IOT - Internet das Coisas",
					route: "/materias/tecnico/iot",
					trimesters: [
						{
							name: "Primeiro Trimestre",
							activities: [
								{
									title: "Projeto Arduino - Sensor de Temperatura",
									description: "Sistema de monitoramento de temperatura com Arduino e display LCD",
									image: "/assets/profile.png",
									badges: [
										{
											label: "H15",
											type: "hab",
											description: "Habilidade 15: Programar microcontroladores",
										},
										{
											label: "H16",
											type: "hab",
											description: "Habilidade 16: Integrar sensores e atuadores",
										},
										{
											label: "C15",
											type: "comp",
											description: "Competência 15: Desenvolvimento de sistemas embarcados",
										},
									],
									links: [
										{
											label: "Código no GitHub",
											url: "https://github.com/exemplo/arduino-temp",
										},
										{
											label: "Vídeo Demonstração",
											url: "https://youtube.com/exemplo-demo",
										},
									],
								},
							],
						},
						{
							name: "Segundo Trimestre",
							activities: [
								{
									title: "Sistema de Automação Residencial",
									description: "Controle de iluminação e temperatura via aplicativo mobile",
									image: "/assets/profile.png",
									badges: [
										{
											label: "H15",
											type: "hab",
											description: "Habilidade 15: Programar microcontroladores",
										},
										{
											label: "H17",
											type: "hab",
											description: "Habilidade 17: Implementar comunicação IoT",
										},
										{
											label: "C16",
											type: "comp",
											description: "Competência 16: Integração de sistemas IoT",
										},
									],
									links: [
										{
											label: "Repositório do Projeto",
											url: "https://github.com/exemplo/automacao",
										},
										{
											label: "Documentação Técnica",
											url: "https://docs.google.com/document/exemplo-iot",
										},
									],
								},
							],
						},
						{
							name: "Terceiro Trimestre",
							activities: [],
						},
					],
				},

				// ========================================
				// BANCO DE DADOS
				// ========================================
				{
					id: "banco-dados",
					name: "Banco de Dados",
					route: "/materias/tecnico/banco-dados",
					trimesters: [
						{
							name: "Primeiro Trimestre",
							activities: [
								{
									title: "Modelagem de Banco de Dados - Sistema Escolar",
									description:
										"Criação de modelo entidade-relacionamento para sistema de gestão escolar",
									image: "/assets/profile.png",
									badges: [
										{
											label: "H20",
											type: "hab",
											description: "Habilidade 20: Modelar bancos de dados relacionais",
										},
										{
											label: "H21",
											type: "hab",
											description: "Habilidade 21: Normalizar estruturas de dados",
										},
										{
											label: "C20",
											type: "comp",
											description: "Competência 20: Design de banco de dados",
										},
									],
									links: [
										{
											label: "Diagrama ER",
											url: "https://drive.google.com/exemplo-mer",
										},
										{
											label: "Script SQL",
											url: "https://github.com/exemplo/sql-escolar",
										},
									],
								},
							],
						},
						{
							name: "Segundo Trimestre",
							activities: [
								{
									title: "Projeto SQL - Consultas Avançadas",
									description:
										"Desenvolvimento de queries complexas com joins, subqueries e funções agregadas",
									image: "/assets/profile.png",
									badges: [
										{
											label: "H22",
											type: "hab",
											description: "Habilidade 22: Escrever consultas SQL complexas",
										},
										{
											label: "H23",
											type: "hab",
											description: "Habilidade 23: Otimizar performance de queries",
										},
										{
											label: "C21",
											type: "comp",
											description: "Competência 21: Manipulação avançada de dados",
										},
									],
									links: [
										{
											label: "Repositório de Queries",
											url: "https://github.com/exemplo/sql-queries",
										},
									],
								},
								{
									title: "Implementação de Stored Procedures",
									description:
										"Criação de procedures e triggers para automação de processos no banco",
									image: "/assets/profile.png",
									badges: [
										{
											label: "H24",
											type: "hab",
											description: "Habilidade 24: Desenvolver stored procedures e triggers",
										},
										{
											label: "C22",
											type: "comp",
											description: "Competência 22: Automação de processos em banco de dados",
										},
									],
									links: [
										{
											label: "Código SQL",
											url: "https://github.com/exemplo/procedures",
										},
										{
											label: "Documentação",
											url: "https://docs.google.com/document/exemplo-procedures",
										},
									],
								},
							],
						},
						{
							name: "Terceiro Trimestre",
							activities: [],
						},
					],
				},
			],
		},
	],
};

// Função auxiliar para buscar matéria por ID
export const getSubjectById = (subjectId) => {
	return portfolioData.subjects.find((subject) => subject.id === subjectId);
};

// Função auxiliar para buscar sub-matéria por ID
export const getSubSubjectById = (subjectId, subSubjectId) => {
	const subject = getSubjectById(subjectId);
	if (!subject || !subject.subSubjects) return null;
	return subject.subSubjects.find((subSubject) => subSubject.id === subSubjectId);
};

// Função auxiliar para obter dados de navegação
export const getNavigationItems = () => {
	return portfolioData.navigation;
};

// Função auxiliar para obter informações pessoais
export const getPersonalInfo = () => {
	return portfolioData.personal;
};

// Função auxiliar para obter dados da seção sobre
export const getAboutData = () => {
	return portfolioData.about;
};

// Função auxiliar para obter PPEs
export const getPPEs = () => {
	return portfolioData.ppes;
};

// Função auxiliar para obter certificados
export const getCertificates = () => {
	return portfolioData.certificates;
};
