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
		name: "Miguel Coelho Florindo",
		description: "Estudante de Desenvolvimento de Sistemas ",
		profileImage: "/assets/WhatsApp Image 2025-04-22 at 15.14.49.jpeg", // Adicione sua foto de perfil aqui
	},

	// ============================================
	// SEÇÃO SOBRE MIM
	// ============================================
	about: {
		title: "Miguel",
		content: [
			"Sou estudante de Desenvolvimento de Sistemas, apaixonado por tecnologia e sempre em busca de novos desafios. Meu objetivo é criar soluções inovadoras que façam a diferença.",
			"Durante minha jornada acadêmica, desenvolvi projetos em diversas áreas, desde desenvolvimento web até IoT e banco de dados. Cada projeto me ensinou algo novo e me motivou a continuar aprendendo.",
			"Este portfólio reúne meus principais trabalhos e conquistas ao longo do curso técnico.",
		], // Cada parágrafo
		image: "assets/WhatsApp Image 2025-04-22 at 15.14.49.jpeg",
	},

	// ============================================
	// PPEs - ATIVIDADES DE RECUPERAÇÃO
	// ============================================
	ppes: [
		
		{
			title: "Atividades de recomposição de aprendizagem da área de Linguagens",
			description: "print do certificado do curso",
			image: "/assets/Captura de tela 2025-11-12 182153.png",
			links: [
				{
					
				},
			],
		},
	],

	// ============================================
	// CERTIFICADOS
	// ============================================
	certificates: [
		{
			title: "Certificado de Conclusão - Curso Literatura",
			issuer: "Plataforma Aprenda",
			date: "2025",
			image: "/assets/Captura de tela 2025-11-12 182153.png",
			link: "https://exemplo.com/certificado/javascript",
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
			path: "https://github.com/miguelc12354",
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
							title: "Apresentação sobre os tipos de poluição",
							description: "Identificar sinais de poluição em imagens, discutir fontes e apresentar descobertas para a turma.",
							image: "/assets/2019-08-01-poluicao-industrial-1.webp",
							badges: [
								{
									label: "H1, H2 e H4",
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
									label: "Apresentação",
									url: "https://www.canva.com/design/DAGe-gGWM74/m8j9z200NqP45s4bAFZ7fA/edit",
									
								},
							],
						
						},
						{
							title: "Mapa mental eletrostática (semana 07/04 a 11/04)",
							description: "Elaborar um mapa mental sobre eletrostática.",
							image: "/assets/estrutura-atomo.jpg",
							badges: [
								{
									label: "",
									type: "hab",
									description:
										"",
								},
								{
									label: "",
									type: "comp",
									description: "",
								},
							],
							links: [
								{
									label: "Relatório Completo",
									url: "https://docs.google.com/document/exemplo1",
								},
							],
						},
						{
							title: "Relatório sobre Estequiometria e a Indústria Brasileira",
							description: "Pesquisar e apresentar aplicações da estequiometria na indústria brasileira.",
							image: "/assets/Estequiometria.jpg",
							badges: [
								{
									label: "",
									type: "hab",
									description:
										"",
								},
								{
									label: "",
									type: "comp",
									description: "",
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

				// ------------------------------------------------------------------------------------ \\
				{
					name: "Segundo Trimestre",
					activities: [
						{
							title: "Evolucionismo",
							description: "Criar um meme sobre evolucionismo.",
							image: "/assets/Carangueijo ferradura.jpg",
							badges: [
								{
									label: "H15 e H18",
									type: "hab",
									description: "",
								},
								{
									label: "",
									type: "comp",
									description: "",
								},
							],
							links: [
								{
									label: "Apresentação",
									url: "https://www.canva.com/design/DAGfi6EBIGQ/XFXQHNErEp9_uqIQ54xauw/edit",
								},
							],
						},
						{
							title: "Atividade Beux - SISTEMA IMUNOLÓGICO E VACINAS",
							description: "nessa atividade tivemos que fazer um flashcard com perguntas e respostas sobre o sistema imunológico e vacinas.",
							image: "/assets/profile.png",
							badges: [
								{
									label: "",
									type: "",
									description:
										"",
								},
								{
									label: "",
									type: "",
									description: "",
								},
							],
							links: [
								{
									label: "Sem link/Alguma coisa deu errado",
									url: "https://docs.google.com/document/exemplo1",
								},
							],
						},
						{
							title: "Equilíbrio Químico e sociedade",
							description: " nessa atividade tivemos que fazer uma pesquisa sobre a fotossintese e o equilíbrio químico.",
							image: "/assets/profile.png",
							badges: [
								{
									label: "",
									type: "",
									description:
										"",
								},
								{
									label: "",
									type: "comp",
									description: "",
								},
							],
							links: [
								{
									label: "Relatório Completo",
									url: "https://docs.google.com/document/d/1Lw88ZFQESNumzMDIA9hwLSEXE6ZK86LD6xK43Ac0d-w/edit?tab=t.0",
								},
							],
						},
					],
				},
				{
					name: "Terceiro Trimestre",
					activities: [
						{
							title: "Atividade Energia: Passado, Presente e Futuro.",
							description: "nessa atividade tive que fazer uma pesquisa sobre a evolução da lampada.",
							image: "/assets/Captura de tela 2025-11-12 173331.png",
							badges: [
								{
									label: "",
									type: "hab",
									description:
										"",
								},
								{
									label: "",
									type: "comp",
									description: "",
								},
							],
							links: [
								{
									label: "Apresentação",
									url: "https://gamma.app/docs/A-Lampada-2r0f0f0vegrxqn7",
								},
							],
						},
						{
							title: "Introdução a Química Orgânica",
							description: "Nessa atividade tivemos que fazer uma pesquisa sobre a Secagem e Etapas de Concentração e Evaporação Controlada na Indústria de Cosméticos e Alimentos.",
							image: "/assets/1076-1624885734-0.jpg",
							badges: [
								{
									label: "",
									type: "hab",
									description:
										"",
								},
								{
									label: "",
									type: "comp",
									description: "",
								},
							],
							links: [
								{
									label: "Padlet",
									url: "https://padlet.com/romuelsilva/trabalhos-3b-uey7nsvc5mrg9ucp?frame_id=page%3ApcfaULjXOvGp7gv0ZlV6U",
								},
							],
						},
						{
							title: "Video documentário",
							description: "nessa atividade tivemos que fazer uma pesquisa sobre a Secagem e Etapas de Concentração e Evaporação Controlada na Indústria de Cosméticos e Alimentos.",
							image: "/assets/profile.png",
							badges: [
								{
									label: "",
									type: "hab",
									description:
										"",
								},
								{
									label: "",
									type: "comp",
									description: "",
								},
							],
							links: [
								{
									label: "Link para o video",
									url: "https://drive.google.com/file/d/1zROIkaOVVkmxoUv7PqTyMv8rydWJ-n-a/view?usp=sharing",
								},
							],
						},
					],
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
							title: "Conflitos Imperialistas e o Início da 1ª Guerra",
							description: "Responder perguntas sobre imperialismo e completar tabela de objetivos e áreas de influência dos países europeus.",
							image: "/assets/soldados-primeira-guerra-mundial.webp",
							badges: [{
									label: "",
									type: "hab",
									description:
										"",
								},
								{
									label: "",
									type: "comp",
									description: "",
								},],
							links: [
								{
									label: "Trabalho Escrito",
									url: "https://docs.google.com/document/d/1GyiKILEelviZMSOnjm9IhpyMn38vkrrP7mKpWZ65kCo/edit?pli=1&tab=t.0",
								},
							],
						},
						{
							title: "Atividade Avaliativa: Quizz Imperialismo",
							description: "Criar um quiz com 9 perguntas sobre o imperialismo nas Américas.",
							image: "/assets/O que era o Destino Manifesto.jpg",
							badges: [{
									label: "",
									type: "hab",
									description:
										"",
								},
								{
									label: "",
									type: "comp",
									description: "",
								},],
							links: [	
								{
									label: "Apresentação",
									url: "https://www.canva.com/design/DAGiWmZpJP8/hxXQoaaBmevySG4yHJN04Q/edit",
								},
							],
						},
						{
							title: "Fim da 2ª Guerra Mundial e Descolonização da África e da Ásia.",
							description: "Tivemos que escolher um pais da africa ou asia que tenha se tornado independente entre 1940 e 1970 e fazer uma pesquisa sobre ele",
							image: "/assets/profile.png",
							badges: [{
									label: "",
									type: "hab",
									description:
										"",
								},
								{
									label: "",
									type: "comp",
									description: "",
								},],
							links: [
								{
									label: "Trabalho Escrito",
									url: "https://docs.google.com/document/d/1jnNAt0WFwBQii5Yn78P__3kJw3tLGmilMDLrm_tjmLw/edit?usp=classroom_web&authuser=0",
								},
							],
						},
					],
				},
				{
					name: "Segundo Trimestre",
					activities: [
						{
							title: "República Oligárquica.",
							description: "Nessa atividade tivemos que compor um dossie sobre os presidentes brasileiros do periodo compreendido entre 1894 e 1930",
							image: "/assets/profile.png",
							badges: [{
									label: "",
									type: "hab",
									description:
										"",
								},
								{
									label: "",
									type: "comp",
									description: "",
								},],
							links: [
								{
									label: "Dossiê",
									url: "https://www.canva.com/design/DAGplbgQbQ4/nPR8tmwXt2ANMNhu3s9qsw/edit",
								},
							],
						},
						{
							title: "Jornal História",
							description: "Nessa atividade tivemos que criar um Jornal Histórico sobre os acontecimentos do final da Primeira Grande Guerra.",
							image: "/assets/profile.png",
							badges: [{
									label: "",
									type: "hab",
									description:
										"",
								},
								{
									label: "",
									type: "comp",
									description: "",
								},],
							links: [
								{
									label: "Jornal",
									url: "https://www.canva.com/design/DAGnVrXXvsQ/ZsaQLzHqRyuyAR22Kqlq0Q/edit?authuser=0",
								},
							],
						},
					],
				},
				{

					name: "Terceiro Trimestre",
					activities: [
						{
							title: "A Engrenagem da Intervenção: Desvendando os Mecanismos dos EUA no Golpe de 1964",
							description: "Nessa atividade tivemos que pesquisar profundamente um dos temas listados e preparar um infográfico e uma apresentação oral para a turma",
							image: "/assets/Captura de tela 2025-11-17 174534.png",
							badges: [{
									label: "",
									type: "hab",
									description:
										"",
								},
								{
									label: "",
									type: "comp",
									description: "",
								},],
							links: [
								{
									label: "Apresentação no canva",
									url: "https://www.canva.com/design/DAG3Xt8nmSQ/JnPJKqPaqIjrCNY2Q6uzkw/edit",
								},
							],
						},
						{
							title: " República Liberal.",
							description: " Nessa atividade tivemos que fazer a construção de uma nova capital para o Brasil.",
							image: "/assets/profile.png",
							badges: [{
									label: "",
									type: "hab",
									description:
										"",
								},
								{
									label: "",
									type: "comp",
									description: "",
								},],
							links: [
								{
									label: "Trabalho Escrito",
									url: "https://docs.google.com/document/d/1tlkGN4dWcTpUu_lH6JZwurY3MLSILtFUzGlvyvinTdg/edit?usp=classroom_web&authuser=1",
								},
							],
						},
						{
							title: "JULGAMENTO HISTÓRICO DE GETÚLIO VARGAS",
							description: "Nessa atividade tivmemos que simular um Julgamento com o Ex presidente Getúlio Vargas",
							image: "/assets/Getulio.webp",
							badges: [{
									label: "H39",
									type: "hab",
									description:
										"Relacionar o papel das instituições sociais às soluções para problemas políticos, econômicos, sociais e  ambientais no contexto da sociedade brasileira.",
								},
								{
									label: "H40",
									type: "Hab",
									description: "Analisar o processo de formação das instituições sociais e políticas, compreendendo seu papel na sociedade.",
								},],
							links: [
								{
									label: "Trabalho Escrito",
									url: "https://docs.google.com/document/d/1A-2AzHRDb-Q0ZrS_1MY2HijqsT_ppsStWCeFmcnRbYM/edit?usp=classroom_web&authuser=1",
								},
							],
						},
					],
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
							title: "Redação Online",
							description: " Apresentar o print da nota da redação online conforme solicitado.",
							image: "/assets/Captura de tela 2025-04-21 200224.png",
							badges: [
								{
									label: "",
									type: "hab",
									description: "",
								},
								{
									label: "",
									type: "comp",
									description: "",
								},
							],
							links: [
								{
									label: "Sem link para a atividade",
									url: "",
								},
							],
						},
						{
							title: "Capa e link da Revista Literária",
							description: "Produzir uma revista literária sobre os livros estudados.",
							image: "/assets/Captura de tela 2025-04-21 200418.png",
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
									url: "https://www.canva.com/design/DAGfdDMdwxg/-n50i02GSWUUt-aejTcF9A/edit",
								},
							],
						},
						{
							title: "Padlet de leituras da UFSC",
							description: "Ler e responder sobre 'Memórias Póstumas de Brás Cubas' e 'Parque Industrial' ",
							image: "/assets/memorias.webp",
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
						{
							title: "Reconto da obra “Pai contra mãe”",
							description: "Fazer o reconto do livro 'Pai contra mãe' de Machado de Assis.",
							image: "/assets/pai contra mae.jpg",
							badges: [
								{
									label: "H4",
									type: "hab",
									description: "",
								},
								{
									label: "C4",
									type: "comp",
									description: "",
								},
							],
							links: [
								{
									label: "Artigo Completo",
									url: "",
								},
							],
						},
					],
				},
				{
					name: "Segundo Trimestre",
					activities: [
						{
							title: "Print da biografia profissional feita no Canva",
							description: "Criar uma biografia profissional.",
							image: "/assets/Captura de tela 2025-04-21 200922.png",
							badges: [
								{
									label: "H22",
									type: "hab",
									description: "",
								},
								{
									label: "",
									type: "comp",
									description: "",
								},
							],
							links: [
								{
									label: "Artigo Completo",
									url: "",
								},
							],
						},
						{
							title: "Repertório para o Enem",
							description: "Criar um site com fontes de informação para alunos do 3º ano.",
							image: "/assets/Captura de tela 2025-04-21 201123.png",
							badges: [
								{
									label: "",
									type: "hab",
									description: "",
								},
								{
									label: "",
									type: "comp",
									description: "",
								},
							],
							links: [
								{
									label: "Site",
									url: "https://sites.google.com/estudante.sesisenai.org.br/rumoafaculdade/in%C3%ADcio",
								},
							],
						},
						{
							title: "Print das notas da redação na plataforma Redação Online",
							description: "Obs: eu tive que fazer a segunda chamada da redação online, portanto não tenho a nota",
							image: "/assets/profile.png",
							
								
						},
						{
							title: "Revista Literária com as atividades sobre os livros “Parque Industrial” e “O outro lado da bola” postados",
							description: "Criar uma revista literária com as atividades sobre os livros 'Parque Industrial' e 'O outro lado da bola'.",
							image: "/assets/Captura de tela 2025-08-25 210253.png",
							badges: [
								{
									label: "",
									type: "hab",
									
								},
								{
									label: "",
									type: "comp",
									
								},
							],
							links: [
								{
									label: "Atividade no classroom",
									url: "https://classroom.google.com/c/NzQ3NzM4NjU1NjM0/a/NzAwMjA3NTIxMzIx/details",
								},
							],
						},
						{
							title: "Atividade de língua inglesa “Que tipo de arte você consome?”",
							description: "azer uma apresentação sobre nossos gostos favoritos tudo em inglês.",
							image: "/assets/Captura de tela 2025-08-25 205538.png",
							badges: [
								{
									label: "",
									type: "hab",
									description: "",
								},
								{
									label: "",
									type: "comp",
									description: "",
								},
							],
							links: [
								{
									label: "Atividade no class",
									url: "https://classroom.google.com/c/NzQ3NzM4NjU1NjM0/a/NzAwMjQwMTI2OTI3/details",
								},
							],
						},
					],
				},
				{
					name: "Terceiro Trimestre",
					activities: [
						
						{
							title: "Nota mais alta redação online",
							description: "Obs: não importa oque eu faça a imagem não ajusta, a minha nota foi 760 e caso queira ver a imagem clique com o botão direito do mouse sobre ela e clique abrir imagem em uma nova guia",
							image: "/assets/Captura de tela 2025-11-12 180224.png",
							badges: [
								{
									label: "H12",
									type: "hab",
									description: "",
								},
								{
									label: "H16",
									type: "hab",
									description: "",
								},
								{
									label: "H15",
									type: "hab",
									description: "",
								},
								{
									label: "H14",
									type: "hab",
									description: "",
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
							title: "Filme Quebrando a Banca",
							description: "Assistir ao filme e responder perguntas relacionadas aos conceitos matemáticos apresentados.",
							image: "/assets/352549b9f40c5cbf521bde894fbc8d05.webp",
							badges: [
								{
									label: "H5",
									type: "hab",
									description: "",
								},
								{
									label: "C5",
									type: "comp",
									description: "",
								},
							],
							links: [
								{
									label: "Sem link para a atividade",
									url: "https://docs.google.com/document/exemplo4",
								},
							],
						},
						{
							title: "Criando a Banca",
							description: "Criar um jogo inspirado no filme e nos conceitos matemáticos estudados.",
							image: "/assets/21.jpg",
							badges: [
								{
									label: "H5",
									type: "hab",
									description: "",
								},
								{
									label: "C5",
									type: "comp",
									description: "",
								},
							],
							links: [
								{
									label: "(sem link pois não foi necessário entregar no class",
									url: "https://docs.google.com/document/exemplo4",
								},
							],
						},
					],
				},
				{
					name: "Segundo Trimestre",
					activities: [
						{
							title: "Nota do PASSE",
							description: "Prova do PASSE",
							image: "/assets/Captura de tela 2025-08-25 213300.png",
							badges: [
								{
									label: "H5",
									type: "hab",
									description: "",
								},
								{
									label: "C5",
									type: "comp",
									description: "",
								},
							],
							links: [
								{
									label: "Sem link para a atividade",
									url: "https://docs.google.com/document/exemplo4",
								},
							],
						},
					],
				},
				{
					name: "Terceiro Trimestre",
					activities: [
						{
							title: "Bolo de caneca",
							description: "Nessa aula pratica deveriamos fazer um bolo de caneca, nosso grupo optou por fazer o bolo com o suco do lilo stich",
							image: "/assets/Imagem do WhatsApp de 2025-11-17 à(s) 16.37.12_f6879a3b.jpg",
							badges: [
								{
									label: "H33",
									type: "hab",
									description: "",
								},
								{
									label: "C5",
									type: "comp",
									description: "",
								},
							],
							links: [
								{
									label: "Sem link para a atividade",
									url: "https://docs.google.com/document/exemplo4",
								},
							],
						},
					],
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
									title: "Hamburgueria: Planilha de Requisitos e Regras de Negócios",
									description: "Elaborar uma planilha com requisitos e regras de negócios de uma hamburgueria.",
									image: "/assets/COmpre aqui seu.png",
									badges: [
										{
											label: "H4",
											type: "hab",
											description: "",
										},
										{
											label: "H7",
											type: "hab",
											description: "",
										},
										{
											label: "C8",
											type: "hab",
											description: "",
										},
									],
									links: [
										{
											label: "Planilha",
											url: "https://docs.google.com/spreadsheets/d/1OR-qrJVU10RQH6j1eSo1Ttr1E9sHL0-ZcRJMhud39Pc/edit?gid=0#gid=0",
										},
									],
								},
							],
						},
						{
							name: "Segundo Trimestre",
							activities: [
								{
									title: "Modelo Lógico",
									description: "elaborar um modelo lógico de um hotel.",
									image: "/assets/profile.png",
									badges: [
										{
											label: "",
											type: "hab",
											description: "",
										},
										{
											label: "",
											type: "hab",
											description: "",
										},
									],
									links: [
										{
											label: "Modelo Logico no google drive",
											url: "https://drive.google.com/file/d/1APaZovtjDwivMrKCU7JGOpSEPGJg71Rt/view?pli=1",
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
								
							],
						},
						{
							name: "Segundo Trimestre",
							activities: [
								{
									title: "S.A - Apresentação 01",
									description: "Apresentar a S.A contendo todos os requisitos solicitados.",
									image: "/assets/GasAlert.jpg",
									badges: [
										{
											label: "H1",
											type: "hab",
											description: "",
										},
										{
											label: "H2",
											type: "hab",
											description: "",
										},
										{
											label: "H3",
											type: "hab",
											description: "",
										},
										{
											label: "H4",
											type: "hab",
											description: "",
										},
										{
											label: "H6",
											type: "hab",
											description: "",
										},
										{
											label: "H7",
											type: "hab",
											description: "",
										},
									],
									links: [
										{
											label: "Apresentação",
											url: "https://www.canva.com/design/DAGiowP0gsQ/V--xFyjktugDZjZF3zS-5Q/edit",
										},
										
									],
								},
							],
						},
						{
							name: "Terceiro Trimestre",
							activities: [

								{
									title: "Link do projeto integrador postado no netlify",
									description: "O meu projeto integrador é a S.A",
									image: "/assets/GasAlert.jpg",
									badges: [
										{
											label: "H1",
											type: "hab",
											description: "",
										},
										{
											label: "H2",
											type: "hab",
											description: "",
										},
										{
											label: "H3",
											type: "hab",
											description: "",
										},
										{
											label: "H4",
											type: "hab",
											description: "",
										},
										{
											label: "H6",
											type: "hab",
											description: "",
										},
										{
											label: "H7",
											type: "hab",
											description: "",
										},
									],
									links: [
										{
											label: "Link do Projeto",
											url: "https://github.com/exemplo/arduino-temp",
										},
										
									],
								},
								
							],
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
								
							],
						},
						{
							name: "Segundo Trimestre",
							activities: [
								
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
