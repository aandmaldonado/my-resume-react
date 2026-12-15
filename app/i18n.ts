import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { chatbotTranslations } from "@/components/chatbot/i18n";

const resources = {
  en: {
    translation: {
      nav: {
        about: "About",
        experience: "Experience",
        education: "Education",
        projects: "Projects",
        skills: "Stack",
        recommendations: "Testimonials",
        contact: "Contact",
      },
      hero: {
        status: "Open to opportunities · Remote in Spain",
        headline: "Senior Backend Engineer & Tech Lead",
        chips: ["Java", "Spring Boot", "Hexagonal Architecture", "Domain-Driven Design", "Spec-Driven Development"],
        lead: "I modernize critical financial systems, from legacy to scalable platforms. I bridge business and technology, and apply AI where it adds real value, helping teams ship faster and better.",
        location: "Gandía, Spain",
        sticker: "{{years}} years of experience",
        download_cv: "Download CV",
        cv_href: "/cv/Alvaro-Maldonado-CV-EN.pdf",
        contact_button: "Let's talk",
      },
      about: {
        title: "About",
        intro: "I started as a software engineer in Chile, and over {{years}} years I have worked across HR, legal, AI & Robotics and, above all, banking and payments. That mix taught me to understand the business before touching the code. I now live in Gandía and modernize critical financial systems, leading teams and using AI where it really adds up.",
        languages: ["Spanish · native", "English · B2"],
        cards: [
          {
            icon: "layers",
            title: "Modernization with judgment",
            description: "I take systems from legacy to clean architectures (DDD, hexagonal architecture, microservices) with quality built in: Clean Code, shift-left testing, and CI/CD."
          },
          {
            icon: "handshake",
            title: "Bridge between business and technology",
            description: "I translate business goals into technical decisions and coordinate areas, vendors, and teams so the change reaches production."
          },
          {
            icon: "brain",
            title: "AI where it adds value",
            description: "I don't apply it to everything. I bring it into the stages of the development cycle where it speeds the team up, always with human oversight and measurable impact."
          }
        ],
      },
      experience: {
        title: "Experience",
        counter: "experiences",
        description: "Description",
        achievements: "Key Achievements",
        responsibilities: "Core Responsibilities",
        stack: "Stack",
        experiences: [
          {
            company: "InAdvance Consulting Group",
            position: "Integration Lead",
            period: "2024 - Present",
            location: "Remote in Spain",
            logo: "/exp/inadvance.jpeg",
            industry: "Banking",
            achievements: [
              "Led the modernization of the payment core, managing distributed microservices architectures with Java and Spring Boot to support 500,000 daily transactions with zero downtime.",
              "Reduced critical incidents by 45% by defining and enforcing quality standards, CI/CD pipelines, and Shift-Left testing, bolstering software reliability and security.",
              "Aligned business objectives with technical execution, translating complex financial requirements into scalable, secure, and fully monitored architectures under robust design principles.",
              "Decreased cycle time by 30% and guaranteed cloud service interoperability by adopting Spec-Driven Development (SDD) alongside AI-assisted backend engineering practices."
            ],
            stack: [
              "Java",
              "Spring Boot",
              "PostgreSQL",
              "MongoDB",
              "GitHub Copilot",
              "Gemini",
              "Antigravity",
              "SonarQube",
              "Veracode",
              "Spock",
              "Karate",
              "ArchUnit",
              "GitHub Actions",
              "Jenkins",
              "Azure DevOps",
              "Docker",
              "Kubernetes",
              "Splunk",
              "Dynatrace",
              "Swagger/OpenAPI",
              "OAuth2",
              "JWT",
              "Gradle",
              "Mockito"
            ]
          },
          {
            company: "Imagemaker",
            position: "Senior Backend Engineer",
            period: "2023 - 2024",
            location: "Chile",
            logo: "/exp/imagemaker.jpeg",
            industry: "Banking",
            achievements: [
              "Architected an AI-driven Legal Engine processing 10,000 monthly documents, slashing operational response times from 48 hours to 3 seconds through a cloud-native architecture.",
              "Accelerated product delivery and reduced technical debt by 30% by orchestrating the transition to scalable microservices with fully automated CI/CD pipelines.",
              "Safeguarded business continuity across critical systems, decreasing downtime by 60% through the implementation of advanced observability and proactive monitoring strategies.",
              "Led the strategic alignment between engineering and business stakeholders, translating complex requirements into technical roadmaps that ensured the successful adoption of the new cloud architecture."
            ],
            stack: [
              "Java",
              "Spring Boot",
              "Oracle DB",
              "Python",
              "FastAPI",
              "GitHub Copilot",
              "SonarQube",
              "Veracode",
              "JUnit",
              "Mockito",
              "Bamboo",
              "Bitbucket",
              "AWS",
              "Docker",
              "Kubernetes",
              "Splunk",
              "Dynatrace",
              "Elasticsearch",
              "Swagger/OpenAPI",
              "OAuth2",
              "JWT",
              "Maven"
            ]
          },
          {
            company: "Falabella",
            position: "Tech Lead",
            period: "2022 - 2023",
            location: "Chile",
            logo: "/exp/falabella.jpeg",
            industry: "HR",
            achievements: [
              "Led the technical modernization of the corporate attendance system for 50,000+ employees across LATAM, cutting technical debt by 35% with Java, Spring Boot, and microservices.",
              "Delivered high availability with zero operational outages for 50,000+ active users through a decoupled transactional core built on Domain-Driven Design (DDD).",
              "Eliminated all data inconsistencies between the core system and external SaaS ecosystem by enabling real-time sync via a distributed event bus (Apache Kafka, GCP Pub/Sub) under an Event-Driven Architecture (EDA).",
              "Standardized corporate SaaS integrations, accelerating time-to-market by 30% while strengthening interoperability and integration security."
            ],
            stack: [
              "Java",
              "Spring Boot",
              "PL/SQL",
              "Oracle DB",
              "Apache Kafka",
              "GCP",
              "Pub/Sub",
              "Swagger/OpenAPI",
              "GitHub Copilot",
              "SonarQube",
              "GitLab",
              "Docker",
              "Kubernetes",
              "OAuth2",
              "JWT"
            ]
          },
          {
            company: "Neurogenesis IA Technologies",
            position: "CTO & Co-Founder",
            period: "2021 - 2022",
            location: "Spain",
            logo: "/exp/neurogenesis.jpeg",
            industry: "AI",
            achievements: [
              "Orchestrated the foundational technical strategy, transforming academic research into a scalable commercial product that successfully validated the business model.",
              "Built a strategic Data Moat by engineering an automated pipeline to curate raw images and videos, structuring a proprietary dataset of 10,000+ records for the computer vision system.",
              "Engineered the core Artificial Intelligence engine (AcuaMattic) by training a CNN model that achieved 92% accuracy, enabling the product's successful commercial launch.",
              "Scaled production infrastructure by designing and implementing cloud-native MLOps architectures on AWS, guaranteeing high availability for AI models.",
              "Directed a 50-person multidisciplinary team to deliver a portfolio of 7 AI and DevOps projects, optimizing resource allocation and accelerating time-to-market."
            ],
            stack: [
              "Python",
              "PyTorch",
              "TensorFlow",
              "Keras",
              "OpenCV",
              "Hugging Face",
              "Scikit-Learn",
              "NumPy",
              "Pandas",
              "Matplotlib",
              "Seaborn",
              "SciPy",
              "AWS",
              "SageMaker",
              "Rekognition",
              "Jupyter Notebook",
              "Raspberry Pi Pico",
              "MicroPython"
            ]
          },
          {
            company: "NTT DATA",
            position: "Senior Backend Engineer",
            period: "2019 - 2021",
            location: "Chile",
            logo: "/exp/nttdata.jpeg",
            industry: "Banking",
            achievements: [
              "Architected a high-availability transactional core, successfully processing 1M+ daily operations in Java and Spring Boot environments to support business scale.",
              "Safeguarded the technical delivery lifecycle, slashing critical vulnerabilities by 50% through the enforcement of strict compliance standards including OWASP and PCI.",
              "Accelerated the adoption of DevSecOps (Shift-Left) practices, automating secure code reviews within CI/CD pipelines by integrating Fortify and Kiuwan.",
              "Led the modernization of the legacy ecosystem, orchestrating the strategic migration from monolithic applications to decoupled microservices architectures."
            ],
            stack: [
              "Java",
              "Spring Boot",
              "JUnit",
              "Mockito",
              "Oracle DB",
              "Swagger/OpenAPI",
              "JWT",
              "SonarQube",
              "Fortify",
              "Kiuwan",
              "GitLab",
              "Maven"
            ]
          },
          {
            company: "Falabella",
            position: "Backend Engineer",
            period: "2015 - 2019",
            location: "Chile",
            logo: "/exp/falabella.jpeg",
            industry: "HR",
            achievements: [
              "Led the evolution and integration of critical corporate technology solutions to unify internal operations and improve efficiency across the ecosystem.",
              "Evolved and scaled corporate Human Resources management, directly impacting operations for more than 50,000 employees through continuous optimization and new critical modules for the Personnel and Compensation System.",
              "Aligned business needs with technical execution, leading requirements gathering and translating non-technical stakeholder demands into viable software solutions."
            ],
            stack: [
              "Java",
              "Oracle DB",
              "PL/SQL",
              "SVN",
              "Shell Script",
              "Control-M",
              "Apache Tomcat"
            ]
          },
          {
            company: "NTT DATA",
            position: "Backend Engineer",
            period: "2010 - 2014",
            location: "Chile",
            logo: "/exp/nttdata.jpeg",
            industry: "Telecom",
            achievements: [
              "Developed and integrated core components for large-scale telecommunications projects, ensuring transactional quality and performance of customer-facing platforms.",
              "Guaranteed the migration of critical services on Movistar Chile's high-traffic portal, keeping operations continuous in a 24/7 high-concurrency environment through robust backend and frontend services.",
              "Increased user autonomy for self-service operations by building and deploying transactional features that reduced the load on traditional service channels."
            ],
            stack: [
              "Java",
              "Oracle DB",
              "IBM WebSphere",
              "Oracle WebLogic",
              "SVN",
              "SonarQube"
            ]
          }
        ]
      },
      education: {
        title: "Education & Specialization",
        counter: "educations",
        educations: [
          {
            institution: "LIDR.co | AI-Powered Careers",
            degree: "AI Engineer (AI4DEVS)",
            period: "2025",
            location: "Spain",
            logo: "/edu/lidr.jpeg",
            concepts: [
              "Strategic application of AI across all stages of the software development lifecycle.",
              "Advanced proficiency in AI-assisted development tools (Copilot, ChatGPT, Cursor).",
              "Efficient generation of code, documentation, and tests using AI.",
              "Methodologies for improving productivity and code quality with AI."
            ]
          },
          {
            institution: "Hackio by thePower",
            degree: "AI Development Bootcamp",
            period: "2025",
            location: "Spain",
            logo: "/edu/hackio.jpeg",
            concepts: [
              "Advanced Python programming for Artificial Intelligence and Machine Learning.",
              "Data analysis and manipulation with Pandas, NumPy, SQL, and MongoDB.",
              "Development of generative models and NLP with Hugging Face and OpenAI.",
              "Backend implementation for AI solutions with Flask and FastAPI."
            ]
          },
          {
            institution: "thePower",
            degree: "Cybersecurity Bootcamp",
            period: "2025",
            location: "Spain",
            logo: "/edu/thepower.jpeg",
            concepts: [
              "Understanding of fundamentals, threats, and attack vectors.",
              "Security across infrastructure, networks, and systems.",
              "Offensive security and secure development (DevSecOps) practices.",
              "Incident management, privacy, and cyber intelligence."
            ]
          },
          {
            institution: "Universitat Politècnica de Catalunya",
            degree: "Master's Degree in Artificial Intelligence",
            period: "2020 - 2021",
            location: "Spain",
            logo: "/edu/upc.jpeg",
            concepts: [
              "Awarded 'Best Final Project' of the graduating class.",
              "Mastery of the theoretical and practical fundamentals of AI.",
              "Development and application of Machine Learning and Neural Network models.",
              "Management and implementation of end-to-end AI projects."
            ]
          },
          {
            institution: "Universidad de Santiago de Chile",
            degree: "Computer Science Engineering",
            period: "2012 - 2017",
            location: "Chile",
            logo: "/edu/usach.jpeg",
            concepts: [
              "Awarded 'Top Student of the Graduating Class'.",
              "Solid foundation in basic sciences and applied mathematics.",
              "Competence in project management and engineering systems.",
              "Mastery of information technologies, algorithms, and software architecture."
            ]
          },
          {
            institution: "Universidad de Santiago de Chile",
            degree: "Bachelor's Degree in Engineering Sciences",
            period: "2012 - 2015",
            location: "Chile",
            logo: "/edu/usach.jpeg",
            concepts: [
              "Foundational studies in Basic Sciences (Calculus, Algebra, Physics).",
              "Core curriculum in Engineering Sciences.",
              "Complementary studies in Human and Social Sciences."
            ]
          },
          {
            institution: "INACAP",
            degree: "Computer Engineering",
            period: "2006 - 2010",
            location: "Chile",
            logo: "/edu/inacap.jpeg",
            concepts: [
              "Development of comprehensive software solutions.",
              "Effective administration of technical, financial, and human resources.",
              "Leadership in the execution of technological and strategic projects.",
              "Application of emerging technologies to drive digital transformation."
            ]
          }
        ]
      },
      projects: {
        title: "Featured Projects",
        counter: "projects",
        more_info: "More Info",
        external_link: "External Link",
        github_repo: "GitHub",
        close: "Back",
        projects: [
          {
            title: "AcuaMattic",
            description: "AI & Robotics for Aquariums. This project aimed to create a tool to facilitate responsible aquarium ownership, blending AI with social and environmental well-being.",
            contents: [
              "As CTO, I led the creation of the AI system from conception through to the initial integration phases. My role encompassed building a proprietary dataset (+10,000 images) and training a high-accuracy CNN model (92% accuracy), defining the architecture for its future integration with a robot prototype.",
              "The system was designed to provide users with personalized, data-driven care recommendations, demonstrating the application of complex AI in a product with a clear purpose."
            ],
            externalLink: "https://www.elconfidencialdigital.com/monarquia/articulo/an/como-evitar-muerte-miles-millones-peces/20211105193248069486.html",
            githubRepo: ""
          },
          {
            title: "JuezSW",
            description: "AI for Insolvency Administration. This system assists companies facing insolvency, who must generate complex liquidation plans that adhere to strict legal regulations for submission in court.",
            contents: [
              "My contribution focused on defining the architecture for a two-stage AI system: creating a dataset by analyzing a legal corpus, and designing an NLP model capable of interpreting legislation to generate the plans.",
              "The concept was designed to drastically reduce plan creation time and ensure regulatory compliance, facilitating efficient and legally sound auction processes."
            ],
            externalLink: "https://digitalfinanzas.com/estilo-de-vida/la-tormenta-perfecta-esta-a-punto-de-llegar-a-espana/",
            githubRepo: ""
          },
          {
            title: "Faculty Engine",
            description: "AI-Powered Legal Analysis. A banking solution designed to accelerate the analysis of legal documents to customize product offerings for SME clients.",
            contents: [
              "I led a Proof of Concept (PoC) applying NLP and Computer Vision techniques to automatically extract and analyze information from PDFs.",
              "The PoC demonstrated a radical improvement in processing efficiency, enabling faster, more accurate data-driven business decision-making."
            ],
            externalLink: "",
            githubRepo: ""
          },
          {
            title: "Time & Attendance",
            description: "Corporate HR System. A multi-country digital attendance platform for Falabella Group, which needed to modernize attendance tracking for over 50,000 employees and gain better operational insights.",
            contents: [
              "As Technical Lead, I orchestrated the full product lifecycle, from decomposing legacy systems to designing an event-driven, microservices-based architecture and integrating with a SaaS provider.",
              "The system significantly improved operational efficiency in shift management and KPI tracking (absenteeism, overtime), while enhancing the employee experience."
            ],
            externalLink: "",
            githubRepo: ""
          },
          {
            title: "Transbank Migration",
            description: "Banking Backoffice Modernization. Transbank's transactional back-office system required a major overhaul to improve maintainability, performance, and security in a high-volume environment.",
            contents: [
              "I played a key role in migrating the legacy platform to a modern microservices architecture (Java), designing high-availability solutions for over 1 million daily transactions.",
              "The migration resulted in a more efficient, scalable, and secure platform, significantly reducing technical debt and operational risks for the client."
            ],
            externalLink: "https://www.youtube.com/watch?v=Nu-q-zOvibA",
            githubRepo: ""
          },
          {
            title: "Andes Online",
            description: "Payment Platform Transformation. A strategic project to modernize a credit card processing platform to ensure operational continuity and strengthen market position.",
            contents: [
              "As an Integration Specialist, I am leading the backend modernization, designing a resilient microservices architecture and ensuring seamless integration between legacy systems and the new platform.",
              "As a project currently in development, my current role focuses on ensuring the integration is successful and scalable, with the goal of enhancing operational efficiency and the customer experience."
            ],
            externalLink: "",
            githubRepo: ""
          }
        ]
      },
      skills: {
        title: "Capabilities & Stack",
        project_management: {
          title: "Leadership & Strategy",
          skills: "Software Architecture, SDD, Product Engineering, API-First, Technical Leadership, Mentoring, Human-in-the-loop, Agile Development",
        },
        ai: {
          title: "AI & Intelligent Systems",
          skills:
            "Agentic Workflows, CNN, HuggingFace, RAG, TensorFlow, LLM, LangChain, GenAI, PyTorch, OpenCV",
        },
        backend: {
          title: "Architecture & Backend",
          skills: "Hexagonal Architecture, Java, Spring Boot, DDD, FastAPI, EDA, Python, BDD, OpenAPI, TDD, NoSQL, SQL",
        },
        cicd: {
          title: "Cloud & DevOps",
          skills: "GitHub Actions, AWS, Elasticsearch, GCP, Kubernetes, Docker, Dynatrace, Jenkins, Splunk",
        },
        code_review: {
          title: "Clean Code & Shift-Left",
          skills: "SonarQube, SOLID, Veracode, Spock, ArchUnit, Karate, Fortify, Swagger, Kiuwan",
        },
        languages: {
          title: "Languages",
          skills: "Spanish Native, English B2",
        },
      },
      recommendations: {
        counter: "Professional Endorsements",
        list: [
          {
            name: "Jesus Garcia",
            text: "Álvaro Maldonado is synonymous with efficiency and quality. A 'top tier' backend developer who combines impressive technical depth with proactivity that makes life easier for the entire team. If there's a fire to put out or an architecture to design, he is the person I trust.",
            picture: "/recommendations/jesus_garcia.jpeg",
            linkedin: "https://www.linkedin.com/in/jesus-garcia-b44209104/",
          },
          {
            name: "Inés García",
            text: "I had the opportunity to accompany Álvaro as a Teacher Assistant for the AI4Devs master's at Lidr, where I closely supervised his work, and I can say with total confidence that his performance was outstanding. He did an excellent job, tackling an ambitious challenge and integrating AI, backend, frontend, and cloud infrastructure. He demonstrated not only technical mastery but also a very clear product vision, making coherent decisions and providing well-thought-out solutions in every phase of the project. His code stood out for being clean, organized, and maintainable, always applying best practices. Personally, his attitude was impeccable: proactive, participatory, respectful, and very pleasant to deal with. I recommend Álvaro without any doubt. He is a profile that adds real value from the very first moment, and I am sure he will continue to excel in any challenge he decides to undertake.",
            picture: "/recommendations/ines_garcia.jpeg",
            linkedin: "https://www.linkedin.com/in/ines-garzeta/",
          },
          {
            name: "Dayli Velasquez",
            text: "Great professional and person, it was a pleasure to be part of the team and great work!",
            picture: "/recommendations/dayli_velasquez.jpeg",
            linkedin: "https://www.linkedin.com/in/dayli-velasquez",
          },
          {
            name: "Denys Lopez",
            text: "I highly recommend Álvaro Maldonado! As a full stack developer, during our collaboration at Everis, he demonstrated exceptional ability to solve complex problems and collaborate effectively in a team. His passion, eagerness to keep learning, work ethic, and communication skills make him a valuable asset to any project.",
            picture: "/recommendations/denys_lopez.jpeg",
            linkedin: "https://www.linkedin.com/in/denys-lopez",
          },
          {
            name: "Rodrigo Parra Cárcamo",
            text: "Álvaro is an excellent professional and a great person. He has a good technical level, is very proactive and dedicated, capable of researching and solving complex problems. He works very well in a team, always contributing to maintaining a good atmosphere. He is very responsible and committed, I recommend him 100%.",
            picture: "/recommendations/rodrigo_parra.jpeg",
            linkedin:
              "https://www.linkedin.com/in/rodrigo-parra-cárcamo-a1872324",
          },
          {
            name: "Nelson Alvarado Vidal",
            text: "Álvaro is a proactive person, I learned a lot from him and he is always motivated in his work.",
            picture: "/recommendations/nelson_alvarado.jpeg",
            linkedin: "https://www.linkedin.com/in/nalvaradov85",
          },
          {
            name: "Sam Hidalgo",
            text: "I worked with Álvaro in the same area. He is a committed and proactive person. Firm and decisive, he adapts very well to teamwork, showing confidence. During the period we worked together, I was able to validate the skills he has for collaborative work and problem solving.",
            picture: "/recommendations/sam_hidalgo.jpeg",
            linkedin: "https://www.linkedin.com/in/sam-hidalgo-nava",
          },
          {
            name: "Carlos Osorio Calmels",
            text: "An excellent professional, passionate, and 100% committed, as a developer very objective and with a broad knowledge of abstraction and process optimization.",
            picture: "/recommendations/carlos_osorio.jpeg",
            linkedin: "https://www.linkedin.com/in/carlosfosorioc",
          },
          {
            name: "Juan Reckmann Cardenas",
            text: "Álvaro is characterized by a high technical level and 100% commitment, he has great leadership qualities and constant support for the whole team, I would work with him again without hesitation, he can solve complex problems in a very short time.",
            picture: "",
            linkedin:
              "https://www.linkedin.com/in/juan-nicolas-reckmann-cardenas-80584b40",
          },
          {
            name: "Antonella Amodio Alvarez",
            text: "I worked with Álvaro during the Time & Attendance project and he has been a great help, providing knowledge and skilled in the technical area, he is a person with integrity, well-developed soft skills, it was a pleasure to work with him!",
            picture: "/recommendations/antonella_amodio.jpeg",
            linkedin: "https://www.linkedin.com/in/antonella-amodio-alvarez",
          },
          {
            name: "Bruno Ivan Aguilera Silva",
            text: "It is a pleasure to recommend Álvaro for his exceptional capabilities and soft skills. With his solid background in Computer Engineering and his Master's in Artificial Intelligence, he has demonstrated over a decade of experience in various sectors. His versatility is reflected in his leadership, problem-solving, and adaptability, in both technical and strategic roles. His proficiency in AI/ML/DL, cloud computing, and backend development makes him stand out. His pursuit of dynamic challenges and his commitment to achieving goals are unmatched. Álvaro is a valuable addition to any technology and leadership team.",
            picture: "/recommendations/bruno_aguilera.jpeg",
            linkedin: "https://www.linkedin.com/in/bruno-ivan-aguilera-silva-b6a91b11",
          },
          {
            name: "Pablo Puelma Hernández",
            text: "Álvaro is a person with a very complete technical profile, capable of solving complex problems quickly and with quality, goal-oriented and with great commitment to his work and colleagues. Personally, he is very responsible, reliable and a great team player, always willing to teach others and support them when they need it and always willing to give a little more to achieve goals.",
            picture: "/recommendations/pablo_puelma.jpeg",
            linkedin: "https://www.linkedin.com/in/pablopuelmah",
          },
          {
            name: "Pedro Alejandro Oronoz",
            text: "I sincerely recommend Álvaro for his professionalism and collaboration during our time working together. His attention to detail, experience and dedication are truly valuable to any team.",
            picture: "/recommendations/pedro_oronoz.jpeg",
            linkedin:
              "https://www.linkedin.com/in/pedro-alejandro-oronoz-5025385a",
          },
          {
            name: "Nelly Manterola",
            text: "I met Álvaro by chance and today I dare to say that he is one of the best technical leaders I have worked with. His results-oriented approach stands out above all and having knowledge of artificial intelligence his vision fosters ethical, responsible values and teamwork is remarkable. It was an excellent experience working with you.",
            picture: "/recommendations/nelly_manterola.jpeg",
            linkedin: "https://www.linkedin.com/in/nellymanterola",
          },
          {
            name: "Almudena Álvarez Sánchez",
            text: "As a Talent Manager, I have had the opportunity to work with Álvaro on his career development in Spain. It has been a great discovery both at a professional and personal level. Álvaro has a hybrid profile that stands out for bridging entrepreneurship and development, with deep knowledge of the latest market technologies such as AI. He comes across as a dedicated and passionate professional who demonstrates his commitment from the very first conversation. Having Álvaro on your project is a safe bet for his knowledge, his involvement, and all the value he brings to the team!",
            picture: "/recommendations/almudena_alvarez.jpeg",
            linkedin: "https://www.linkedin.com/in/almudena-alvarez-sanchez/",
          },
        ]
      },
      footer: {
        slogan: "Find a way or make one!",
        made_with: "Designed & Built by almap[i]",
        copyright: "© {year}. ALL RIGHTS RESERVED."
      },
      contact: {
        title: "Start a Conversation",
        subtitle: "Are you interested in working together or have a proposal? Contact me!",
        slogan: "Turning business vision into scalable products",
        flipHint: "Tap the card to flip it",
        back: {
          email: "readme.md@almapi.dev",
          linkedin: "@alvaro-maldonado-pinto-ai",
          github: "@aandmaldonado",
          city: "Spain"
        }
      },
      chatbot: chatbotTranslations.en
    }
  },
  es: {
    translation: {
      nav: {
        about: "Sobre mí",
        experience: "Experiencia",
        education: "Formación",
        projects: "Proyectos",
        skills: "Stack",
        recommendations: "Testimonios",
        contact: "Contacto",
      },
      hero: {
        status: "Abierto a oportunidades · Remoto en España",
        headline: "Senior Backend Engineer & Tech Lead",
        chips: ["Java", "Spring Boot", "Arquitectura Hexagonal", "Domain-Driven Design", "Spec-Driven Development"],
        lead: "Llevo sistemas financieros del legacy a plataformas modernas y escalables. Alineo negocio y tecnología, y aplico IA donde aporta valor real para que el equipo entregue más y mejor.",
        location: "Gandía, España",
        sticker: "{{years}} años de experiencia",
        download_cv: "Descargar CV",
        cv_href: "/cv/Alvaro-Maldonado-CV-ES.pdf",
        contact_button: "Hablemos",
      },
      about: {
        title: "Sobre mí",
        intro: "Empecé como ingeniero de software en Chile y en {{years}} años he pasado por RRHH, legal, IA & Robótica y, sobre todo, banca y pagos. Esa mezcla me enseñó a entender el negocio antes de tocar el código. Hoy vivo en Gandía y me dedico a modernizar sistemas financieros críticos, liderando equipos y usando la IA donde de verdad suma.",
        languages: ["Español · nativo", "Inglés · B2"],
        cards: [
          {
            icon: "layers",
            title: "Modernización con criterio",
            description: "Saco sistemas del legacy a arquitecturas limpias (DDD, arquitectura hexagonal, microservicios) con calidad de serie: Clean Code, shift-left testing y CI/CD."
          },
          {
            icon: "handshake",
            title: "Puente entre negocio y tecnología",
            description: "Traduzco objetivos de negocio en decisiones técnicas y coordino áreas, proveedores y equipos para que el cambio llegue a producción."
          },
          {
            icon: "brain",
            title: "IA donde aporta valor",
            description: "No la aplico a todo. La integro en las fases del ciclo de desarrollo donde acelera al equipo, siempre con supervisión humana y con impacto medible."
          }
        ],
      },
      experience: {
        title: "Experiencia",
        counter: "experiencias",
        description: "Descripción",
        achievements: "Logros Clave",
        responsibilities: "Responsabilidades Principales",
        stack: "Stack",
        experiences: [
          {
            company: "InAdvance Consulting Group",
            position: "Integration Lead",
            period: "2024 - Presente",
            location: "Remoto en España",
            logo: "/exp/inadvance.jpeg",
            industry: "Banca",
            achievements: [
              "Lidero la modernización del núcleo de pagos, gestionando arquitecturas distribuidas basadas en microservicios con Java y Spring Boot que soportan 500.000 transacciones diarias sin interrupciones.",
              "Reduje un 45% los incidentes críticos al definir y aplicar estándares de calidad, pipelines de CI/CD y pruebas Shift-Left, reforzando la fiabilidad y la seguridad del software.",
              "Alineé los objetivos de negocio con la ejecución técnica mediante Domain-Driven Design (DDD), traduciendo requisitos financieros complejos en arquitecturas escalables, seguras y monitorizadas.",
              "Reduje un 30% el cycle time y garanticé la interoperabilidad de servicios en la nube mediante Spec-Driven Development (SDD) y buenas prácticas de ingeniería backend asistida por IA."
            ],
            stack: [
              "Java",
              "Spring Boot",
              "PostgreSQL",
              "MongoDB",
              "GitHub Copilot",
              "Gemini",
              "Antigravity",
              "SonarQube",
              "Veracode",
              "Spock",
              "Karate",
              "ArchUnit",
              "GitHub Actions",
              "Jenkins",
              "Azure DevOps",
              "Docker",
              "Kubernetes",
              "Splunk",
              "Dynatrace",
              "Swagger/OpenAPI",
              "OAuth2",
              "JWT",
              "Gradle",
              "Mockito"
            ]
          },
          {
            company: "Imagemaker",
            position: "Senior Backend Engineer",
            period: "2023 - 2024",
            location: "Chile",
            logo: "/exp/imagemaker.jpeg",
            industry: "Banca",
            achievements: [
              "Diseñé un Motor de IA para análisis legal que procesa 10.000 documentos mensuales, reduciendo los tiempos de respuesta operativos de 48 horas a 3 segundos bajo una arquitectura cloud-native.",
              "Aceleré el despliegue de producto y reduje la deuda técnica en un 30% al orquestar la transición hacia microservicios escalables con pipelines de CI/CD totalmente automatizados.",
              "Blindé la continuidad del negocio en sistemas críticos, disminuyendo el downtime un 60% mediante la implementación de estrategias avanzadas de observabilidad y monitorización proactiva.",
              "Lideré la alineación estratégica entre el equipo de ingeniería y los stakeholders de negocio, traduciendo requerimientos complejos en roadmaps técnicos que aseguraron la adopción exitosa de la nueva arquitectura cloud."
            ],
            stack: [
              "Java",
              "Spring Boot",
              "Oracle DB",
              "Python",
              "FastAPI",
              "GitHub Copilot",
              "SonarQube",
              "Veracode",
              "JUnit",
              "Mockito",
              "Bamboo",
              "Bitbucket",
              "AWS",
              "Docker",
              "Kubernetes",
              "Splunk",
              "Dynatrace",
              "Elasticsearch",
              "Swagger/OpenAPI",
              "OAuth2",
              "JWT",
              "Maven"
            ]
          },
          {
            company: "Falabella",
            position: "Tech Lead",
            period: "2022 - 2023",
            location: "Chile",
            logo: "/exp/falabella.jpeg",
            industry: "RRHH",
            achievements: [
              "Dirigí la modernización tecnológica del sistema de asistencia corporativo para +50.000 empleados en LATAM, logrando una reducción del 35% en la deuda técnica con Java, Spring Boot y microservicios.",
              "Garanticé alta disponibilidad sin caídas operativas para +50.000 usuarios activos mediante un núcleo transaccional desacoplado basado en Domain-Driven Design (DDD).",
              "Eliminé al 100% las inconsistencias de datos entre el sistema core y el ecosistema SaaS externo, logrando sincronización en tiempo real con un bus de eventos distribuido (Apache Kafka, GCP Pub/Sub) bajo arquitectura Event-Driven (EDA).",
              "Estandaricé la integración de ecosistemas SaaS a nivel corporativo, acelerando el time-to-market un 30% y reforzando la interoperabilidad y la seguridad en las integraciones."
            ],
            stack: [
              "Java",
              "Spring Boot",
              "PL/SQL",
              "Oracle DB",
              "Apache Kafka",
              "GCP",
              "Pub/Sub",
              "Swagger/OpenAPI",
              "GitHub Copilot",
              "SonarQube",
              "GitLab",
              "Docker",
              "Kubernetes",
              "OAuth2",
              "JWT"
            ]
          },
          {
            company: "Neurogenesis IA Technologies",
            position: "CTO & Co-Founder",
            period: "2021 - 2022",
            location: "España",
            logo: "/exp/neurogenesis.jpeg",
            industry: "IA",
            achievements: [
              "Orquesté la estrategia tecnológica fundacional, transformando investigación académica en un producto comercial escalable que validó el modelo de negocio de la compañía.",
              "Construí una ventaja competitiva (Data Moat) mediante el diseño de un pipeline automatizado para curar imágenes y videos crudos, estructurando un dataset propietario de +10.000 registros para el sistema de visión artificial.",
              "Desarrollé el motor principal de Inteligencia Artificial (AcuaMattic) entrenando un modelo CNN que alcanzó un 92% de precisión, viabilizando el lanzamiento comercial del producto.",
              "Escale la infraestructura de producción al diseñar e implementar arquitecturas MLOps cloud-native sobre AWS, garantizando la alta disponibilidad de los modelos.",
              "Dirigí un equipo multidisciplinar de 50 profesionales en la ejecución de un portafolio de 7 proyectos de IA y DevOps, optimizando los recursos y acelerando el time-to-market."
            ],
            stack: [
              "Python",
              "PyTorch",
              "TensorFlow",
              "Keras",
              "OpenCV",
              "Hugging Face",
              "Scikit-Learn",
              "NumPy",
              "Pandas",
              "Matplotlib",
              "Seaborn",
              "SciPy",
              "AWS",
              "SageMaker",
              "Rekognition",
              "Jupyter Notebook",
              "Raspberry Pi Pico",
              "MicroPython"
            ]
          },
          {
            company: "NTT DATA",
            position: "Senior Backend Engineer",
            period: "2019 - 2021",
            location: "Chile",
            logo: "/exp/nttdata.jpeg",
            industry: "Banca",
            achievements: [
              "Arquitecté un núcleo transaccional de alta disponibilidad, soportando con éxito el procesamiento de +1 millón de operaciones diarias en entornos Java y Spring Boot para escalar el negocio.",
              "Blindé la seguridad del delivery técnico, reduciendo las vulnerabilidades críticas en un 50% al auditar e implementar estrictos estándares normativos como OWASP y PCI.",
              "Aceleré la adopción de prácticas DevSecOps (Shift-Left), automatizando la revisión de código seguro en los pipelines de CI/CD mediante la integración de Fortify y Kiuwan.",
              "Lideré la modernización del ecosistema legacy, orquestando la migración de complejas aplicaciones monolíticas hacia una arquitectura de microservicios desacoplados."
            ],
            stack: [
              "Java",
              "Spring Boot",
              "JUnit",
              "Mockito",
              "Oracle DB",
              "Swagger/OpenAPI",
              "JWT",
              "SonarQube",
              "Fortify",
              "Kiuwan",
              "GitLab",
              "Maven"
            ]
          },
          {
            company: "Falabella",
            position: "Backend Engineer",
            period: "2015 - 2019",
            location: "Chile",
            logo: "/exp/falabella.jpeg",
            industry: "RRHH",
            achievements: [
              "Lideré la evolución e integración de soluciones tecnológicas corporativas críticas para unificar la operativa interna y mejorar la eficiencia a nivel de ecosistema.",
              "Evolucioné y escalé la gestión de Recursos Humanos a nivel corporativo, impactando la operativa de más de 50.000 empleados mediante la optimización continua y el desarrollo de nuevos módulos críticos para el Sistema de Personal y Remuneraciones.",
              "Aseguré el alineamiento entre las necesidades de negocio y la ejecución técnica, liderando la toma de requerimientos y traduciendo las demandas de stakeholders no técnicos en soluciones de software viables."
            ],
            stack: [
              "Java",
              "Oracle DB",
              "PL/SQL",
              "SVN",
              "Shell Script",
              "Control-M",
              "Apache Tomcat"
            ]
          },
          {
            company: "NTT DATA",
            position: "Backend Engineer",
            period: "2010 - 2014",
            location: "Chile",
            logo: "/exp/nttdata.jpeg",
            industry: "Telecom",
            achievements: [
              "Desarrollé e integré componentes core para proyectos de telecomunicaciones de gran escala, asegurando la calidad transaccional y el rendimiento de plataformas orientadas al cliente final.",
              "Garanticé la migración de servicios críticos en el portal masivo de Movistar Chile, manteniendo la continuidad operativa en un entorno de alta concurrencia 24/7 mediante servicios backend y frontend robustos.",
              "Aumenté la autonomía del usuario para gestionar operaciones de autoservicio, desarrollando y desplegando funcionalidades transaccionales que redujeron la carga operativa sobre los canales tradicionales de atención."
            ],
            stack: [
              "Java",
              "Oracle DB",
              "IBM WebSphere",
              "Oracle WebLogic",
              "SVN",
              "SonarQube"
            ]
          }
        ]
      },
      education: {
        title: "Formación y Especialización",
        counter: "formaciones",
        educations: [
          {
            institution: "LIDR.co | AI-Powered Careers",
            degree: "AI Engineer (AI4DEVS)",
            period: "2025",
            location: "España",
            logo: "/edu/lidr.jpeg",
            concepts: [
              "Aplicación estratégica de IA en todas las etapas del ciclo de vida del software.",
              "Dominio avanzado de herramientas de desarrollo asistido por IA (Copilot, ChatGPT, Cursor).",
              "Generación eficiente de código, documentación y pruebas utilizando IA.",
              "Metodologías para la mejora de la productividad y calidad del código mediante IA."
            ]
          },
          {
            institution: "Hackio by thePower",
            degree: "Bootcamp en Desarrollo de IA",
            period: "2025",
            location: "España",
            logo: "/edu/hackio.jpeg",
            concepts: [
              "Programación avanzada en Python para Inteligencia Artificial y Machine Learning.",
              "Análisis y manipulación de datos con Pandas, NumPy, SQL y MongoDB.",
              "Desarrollo de modelos generativos y NLP con Hugging Face y OpenAI.",
              "Implementación de backend para soluciones de IA con Flask y FastAPI."
            ]
          },
          {
            institution: "thePower",
            degree: "Bootcamp en Ciberseguridad",
            period: "2025",
            location: "España",
            logo: "/edu/thepower.jpeg",
            concepts: [
              "Comprensión de fundamentos, amenazas y vectores de ataque.",
              "Seguridad en infraestructura, redes y sistemas.",
              "Prácticas de seguridad ofensiva y desarrollo seguro (DevSecOps).",
              "Gestión de incidentes, privacidad y ciberinteligencia."
            ]
          },
          {
            institution: "Universitat Politècnica de Catalunya",
            degree: "Máster en Inteligencia Artificial",
            period: "2020 - 2021",
            location: "España",
            logo: "/edu/upc.jpeg",
            concepts: [
              "Reconocimiento al 'Mejor Proyecto de Fin de Máster' de la promoción.",
              "Dominio de los fundamentos teóricos y prácticos de la IA.",
              "Desarrollo y aplicación de modelos de Machine Learning y Redes Neuronales.",
              "Gestión e implementación de proyectos de IA de extremo a extremo."
            ]
          },
          {
            institution: "Universidad de Santiago de Chile",
            degree: "Ingeniería Civil en Informática",
            period: "2012 - 2017",
            location: "Chile",
            logo: "/edu/usach.jpeg",
            concepts: [
              "Reconocimiento como 'Mejor Alumno de la Promoción'.",
              "Sólida formación en ciencias básicas y matemáticas aplicadas.",
              "Competencia en gestión de proyectos y sistemas de ingeniería.",
              "Dominio de tecnologías de la información, algoritmos y arquitecturas de software."
            ]
          },
          {
            institution: "Universidad de Santiago de Chile",
            degree: "Licenciatura en Ciencias de la Ingeniería",
            period: "2012 - 2015",
            location: "Chile",
            logo: "/edu/usach.jpeg",
            concepts: [
              "Estudios fundacionales en Ciencias Básicas (Cálculo, Álgebra, Física).",
              "Currículum central en Ciencias de la Ingeniería.",
              "Estudios complementarios en Ciencias Humanas y Sociales."
            ]
          },
          {
            institution: "INACAP",
            degree: "Ingeniería en Informática",
            period: "2006 - 2010",
            location: "Chile",
            logo: "/edu/inacap.jpeg",
            concepts: [
              "Desarrollo de soluciones de software integrales.",
              "Administración de recursos técnicos, financieros y humanos.",
              "Liderazgo en la ejecución de proyectos tecnológicos y estratégicos.",
              "Aplicación de tecnologías emergentes para la transformación digital."
            ]
          }
        ]
      },
      projects: {
        title: "Proyectos destacados",
        counter: "proyectos",
        more_info: "Más Info",
        external_link: "Link Externo",
        github_repo: "GitHub",
        close: "Volver",
        projects: [
          {
            title: "AcuaMattic",
            description: "IA y Robótica para Acuarios. Este proyecto buscaba crear una herramienta para facilitar la tenencia responsable de acuarios, uniendo la IA con el bienestar social y medioambiental.",
            contents: [
              "Como CTO, lideré la creación del sistema de IA desde la concepción hasta las fases iniciales de integración. Mi rol abarcó la creación de un dataset propio (+10.000 imágenes) y el entrenamiento de un modelo CNN (92% de precisión), definiendo la arquitectura para su futura integración con un prototipo de robot.",
              "El sistema fue diseñado para ofrecer recomendaciones de cuidado personalizadas y basadas en datos, demostrando la aplicación de IA compleja en un producto con un propósito claro."
            ],
            externalLink: "https://www.elconfidencialdigital.com/monarquia/articulo/an/como-evitar-muerte-miles-millones-peces/20211105193248069486.html",
            githubRepo: ""
          },
          {
            title: "JuezSW",
            description: "IA para Administración Concursal. Este sistema asiste a empresas en suspensión de pagos, que necesitan generar complejos planes de liquidación cumpliendo con una estricta normativa legal para ser presentados ante un juez.",
            contents: [
              "Participé en la fase de concepción y diseño, definiendo la arquitectura de un sistema de IA de dos fases: la creación de un dataset mediante el análisis de un corpus legal, y el diseño de un modelo de NLP capaz de interpretar la legislación para generar los planes.",
              "El concepto fue diseñado para reducir drásticamente el tiempo de elaboración de planes y garantizar el cumplimiento normativo, facilitando procesos de subasta eficientes y legalmente sólidos."
            ],
            externalLink: "https://digitalfinanzas.com/estilo-de-vida/la-tormenta-perfecta-esta-a-punto-de-llegar-a-espana/",
            githubRepo: ""
          },
          {
            title: "Motor de Facultades",
            description: "Análisis Legal con IA. Una solución bancaria diseñada para acelerar el análisis de documentos legales y así personalizar la oferta de productos a clientes del sector PYME.",
            contents: [
              "Lideré una Prueba de Concepto (PoC) aplicando técnicas de NLP y Visión por Computador para extraer y analizar automáticamente la información de los PDFs.",
              "La PoC demostró una mejora radical en la eficiencia del procesamiento, permitiendo una toma de decisiones de negocio más rápida y precisa basada en datos."
            ],
            externalLink: "",
            githubRepo: ""
          },
          {
            title: "Time & Attendance",
            description: "Sistema Corporativo de RRHH. Una plataforma de asistencia digital multi-país para el Grupo Falabella, que necesitaba modernizar su seguimiento de asistencia para más de 50.000 empleados y obtener mejores insights operativos.",
            contents: [
              "Como Líder Técnico, orquesté el ciclo de vida completo del producto, desde la descomposición de sistemas legados hasta el diseño de una arquitectura de microservicios basada en eventos y la integración con un proveedor SaaS.",
              "El sistema mejoró significativamente la eficiencia operativa en la gestión de turnos y el seguimiento de KPIs (ausentismo, horas extras), mientras mejoraba la experiencia del empleado."
            ],
            externalLink: "",
            githubRepo: ""
          },
          {
            title: "Migración Transbank",
            description: "Modernización de Backoffice Bancario. El sistema de backoffice transaccional de Transbank requería una revisión mayor para mejorar la mantenibilidad, el rendimiento y la seguridad en un entorno de alto volumen.",
            contents: [
              "Jugué un papel clave en la migración del sistema legado a una arquitectura moderna de microservicios (Java), diseñando soluciones de alta disponibilidad para más de 1 millón de transacciones diarias.",
              "La migración resultó en una plataforma más eficiente, escalable y segura, reduciendo significativamente la deuda técnica y los riesgos operativos para el cliente."
            ],
            externalLink: "https://www.youtube.com/watch?v=Nu-q-zOvibA",
            githubRepo: ""
          },
          {
            title: "Andes Online",
            description: "Transformación de Plataforma de Pagos. Un proyecto estratégico para modernizar la plataforma de procesamiento de tarjetas y asegurar la continuidad operativa en el mercado.",
            contents: [
              "Como Especialista en Integración, estoy liderando la modernización del backend, diseñando una arquitectura de microservicios resiliente y asegurando la integración fluida entre los sistemas legados y la nueva plataforma.",
              "Como proyecto actualmente en desarrollo, mi rol se centra en garantizar que la integración sea exitosa y escalable, con el objetivo de mejorar la eficiencia operativa y la experiencia del cliente."
            ],
            externalLink: "",
            githubRepo: ""
          }
        ]
      },
      skills: {
        title: "Capacidades y Stack Técnico",
        project_management: {
          title: "Liderazgo & Estrategia",
          skills: "Arquitectura de Software, SDD, Ingeniería de Producto, API-First, Liderazgo Técnico, Mentoring, Human-in-the-loop, Desarrollo Ágil",
        },
        ai: {
          title: "IA & Sistemas Inteligentes",
          skills:
            "Agentic Workflows, CNN, HuggingFace, RAG, TensorFlow, LLM, LangChain, GenAI, PyTorch, OpenCV",
        },
        backend: {
          title: "Arquitectura & Backend",
          skills: "Arquitectura Hexagonal, Java, Spring Boot, DDD, FastAPI, EDA, Python, BDD, OpenAPI, TDD, NoSQL, SQL",
        },
        cicd: {
          title: "Cloud & DevOps",
          skills: "GitHub Actions, AWS, Elasticsearch, GCP, Kubernetes, Docker, Dynatrace, Jenkins, Splunk",
        },
        code_review: {
          title: "Clean Code & Shift-Left",
          skills: "SonarQube, SOLID, Veracode, Spock, ArchUnit, Karate, Fortify, Swagger, Kiuwan",
        },
        languages: {
          title: "Idiomas",
          skills: "Español Nativo, Inglés B2",
        },
      },
      recommendations: {
        counter: "Testimonios de Impacto",
        list: [
          {
            name: "Jesus Garcia",
            text: "Álvaro Maldonado es sinónimo de eficiencia y calidad. Un desarrollador backend \"top tier\" que combina una profundidad técnica impresionante con una proactividad que facilita la vida de todo el equipo. Si hay un fuego que apagar o una arquitectura que diseñar, es la persona en quien confío.",
            picture: "/recommendations/jesus_garcia.jpeg",
            linkedin: "https://www.linkedin.com/in/jesus-garcia-b44209104/",
          },
          {
            name: "Inés García",
            text: "Tuve la oportunidad de acompañar a Álvaro como Teacher Assistant del máster AI4Devs en Lidr, donde supervisé de cerca su trabajo, y puedo decir con total seguridad que su rendimiento fue sobresaliente. Realizó un trabajo excelente, abordando un reto ambicioso e integrando IA, backend, frontend e infraestructura en la nube. Demostró no solo dominio técnico, sino también una visión de producto muy clara, tomando decisiones coherentes y aportando soluciones bien pensadas en cada fase del proyecto. Su código destacaba por ser limpio, ordenado y mantenible, siempre aplicando las mejores prácticas. En lo personal, su actitud fue impecable: proactivo, participativo, respetuoso y muy agradable de tratar. Recomiendo sin ninguna duda a Álvaro. Es un perfil que aporta valor real desde el primer momento y estoy segura de que seguirá sobresaliendo en cualquier desafío que decida asumir.",
            picture: "/recommendations/ines_garcia.jpeg",
            linkedin: "https://www.linkedin.com/in/ines-garzeta/",
          },
          {
            name: "Dayli Velasquez",
            text: "Gran profesional y persona, todo un gusto haber formado equipo y buen trabajo!",
            picture: "/recommendations/dayli_velasquez.jpeg",
            linkedin: "https://www.linkedin.com/in/dayli-velasquez",
          },
          {
            name: "Denys Lopez",
            text: "¡Recomiendo encarecidamente a Álvaro Maldonado! Como desarrollador full stack, durante nuestra colaboración en Everis, demostró una excepcional capacidad para resolver problemas complejos y colaborar eficazmente en equipo. Su pasión, ánimo de seguir aprendiendo, ética de trabajo y habilidades de comunicación hacen de él un valioso activo para cualquier proyecto.",
            picture: "/recommendations/denys_lopez.jpeg",
            linkedin: "https://www.linkedin.com/in/denys-lopez",
          },
          {
            name: "Rodrigo Parra Cárcamo",
            text: "Álvaro es un excelente profesional y una gran persona. Tiene un buen nivel técnico, muy proactivo y dedicado, capaz de investigar y resolver problemas complejos. Trabaja muy bien en equipo, contribuyendo siempre a mantener un buen ambiente. Es muy responsable y comprometido, lo recomiendo 100%.",
            picture: "/recommendations/rodrigo_parra.jpeg",
            linkedin:
              "https://www.linkedin.com/in/rodrigo-parra-cárcamo-a1872324",
          },
          {
            name: "Nelson Alvarado Vidal",
            text: "Álvaro es una persona proactiva, aprendí mucho de él y siempre motivado en su trabajo.",
            picture: "/recommendations/nelson_alvarado.jpeg",
            linkedin: "https://www.linkedin.com/in/nalvaradov85",
          },
          {
            name: "Sam Hidalgo",
            text: "Trabajé con Álvaro en la misma área. Es una persona comprometida y proactiva. Firme y resolutivo, se adapta muy bien al trabajo en equipo mostrándose seguro. Durante el periodo que trabajamos juntos pude validar las habilidades que tiene para el trabajo colaborativo y la resolución de problemas.",
            picture: "/recommendations/sam_hidalgo.jpeg",
            linkedin: "https://www.linkedin.com/in/sam-hidalgo-nava",
          },
          {
            name: "Carlos Osorio Calmels",
            text: "Un excelente profesional, apasionado, y comprometido al 100%, como desarrollador muy objetivo y con un amplio conocimiento de abstracción y optimización de procesos.",
            picture: "/recommendations/carlos_osorio.jpeg",
            linkedin: "https://www.linkedin.com/in/carlosfosorioc",
          },
          {
            name: "Juan Reckmann Cardenas",
            text: "Álvaro se caracteriza por un gran nivel técnico y compromiso 100%, tiene grandes cualidades de líder y de apoyo constante a todo el equipo, volvería a trabajar con él sin problema, puede solucionar problemas complejos en muy poco tiempo.",
            picture: "",
            linkedin:
              "https://www.linkedin.com/in/juan-nicolas-reckmann-cardenas-80584b40",
          },
          {
            name: "Antonella Amodio Alvarez",
            text: "Trabajé con Álvaro durante el proyecto de Time & Attendance y ha sido de gran ayuda aportando conocimientos y capacitado en el área técnica, es una persona con integridad, habilidades blandas desarrolladas, fue un placer trabajar con él!",
            picture: "/recommendations/antonella_amodio.jpeg",
            linkedin: "https://www.linkedin.com/in/antonella-amodio-alvarez",
          },
          {
            name: "Bruno Ivan Aguilera Silva",
            text: "Es un placer recomendar a Álvaro por sus excepcionales capacidades y habilidades blandas. Con su sólida formación en Ingeniería Civil en Informática y su Máster en Inteligencia Artificial, ha demostrado más de una década de experiencia en diversos sectores. Su versatilidad se refleja en su liderazgo, resolución de problemas y adaptabilidad, tanto en roles técnicos como estratégicos. Su destreza en IA/ML/DL, cloud computing y desarrollo backend lo hace sobresalir. Su búsqueda de desafíos dinámicos y su compromiso para lograr metas son inigualables. Álvaro es una valiosa adición para cualquier equipo tecnológico y de liderazgo.",
            picture: "/recommendations/bruno_aguilera.jpeg",
            linkedin: "https://www.linkedin.com/in/bruno-ivan-aguilera-silva-808b61166/",
          },
          {
            name: "Pablo Puelma Hernández",
            text: "Álvaro es una persona con un perfil técnico muy completo, capaz de resolver problemas complejos de forma rápida y con calidad, orientado al logro y con un gran compromiso por su trabajo y compañeros. En lo personal, es muy responsable, confiable y un gran compañero de equipo, siempre dispuesto a enseñar a los demás y a apoyarlos cuando lo necesitan y está siempre dispuesto a dar un poco más para lograr las metas.",
            picture: "/recommendations/pablo_puelma.jpeg",
            linkedin: "https://www.linkedin.com/in/pablopuelmah",
          },
          {
            name: "Pedro Alejandro Oronoz",
            text: "Quiero recomendar sinceramente a Álvaro por su profesionalismo y colaboración durante nuestro tiempo de trabajo conjunto. Su atención a los detalles, su experiencia y dedicación son verdaderamente valiosas para cualquier equipo.",
            picture: "/recommendations/pedro_oronoz.jpeg",
            linkedin:
              "https://www.linkedin.com/in/pedro-alejandro-oronoz-5025385a",
          },
          {
            name: "Nelly Manterola",
            text: "Conocí a Álvaro de manera accidental y hoy me atrevo a decir que es uno de los mejores líderes técnicos con los que he trabajado. Su orientación a resultados destaca por sobre todo y al contar con conocimientos de inteligencia artificial su mirada fomenta valores éticos, responsables y el trabajo en equipo es notable. Excelente experiencia fue trabajar junto a ti.",
            picture: "/recommendations/nelly_manterola.jpeg",
            linkedin: "https://www.linkedin.com/in/nellymanterola",
          },
          {
            name: "Almudena Álvarez Sánchez",
            text: "Como Talent Manager he tenido la oportunidad de trabajar con Álvaro en su desarrollo de carrera en España. Ha sido gran descubrimiento tanto a nivel profesional como personal. Álvaro es perfil que destaca por tener un perfil híbrido entre emprendimiento y desarrollo con grandes conocimientos de las últimas tecnologías del mercado como es la IA. Se muestra como un profesional entregado y apasionado de su trabajo que lo demuestra desde el primer momento que hablas con él. Contar con Álvaro en tu proyecto es una apuesta segura por su conocimiento, su implicación y por todo el valor que añade en el equipo!",
            picture: "/recommendations/almudena_alvarez.jpeg",
            linkedin: "https://www.linkedin.com/in/almudena-alvarez-sanchez/",
          },
        ]
      },
      footer: {
        slogan: "Find a way or make one!",
        made_with: "Diseñado y construido por almap[i]",
        copyright: "© {year}. TODOS LOS DERECHOS RESERVADOS."
      },
      contact: {
        title: "Iniciemos una Conversación",
        subtitle: "¿Te interesa trabajar juntos o tienes una propuesta? ¡Contáctame!",
        slogan: "Transformo visión de negocio en productos escalables",
        flipHint: "Toca la tarjeta para voltearla",
        back: {
          email: "readme.md@almapi.dev",
          linkedin: "@alvaro-maldonado-pinto-ai",
          github: "@aandmaldonado",
          city: "España"
        }
      },
      chatbot: chatbotTranslations.es
    }
  }
};

i18n.use(initReactI18next).init({
  resources,
  lng: "es",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
