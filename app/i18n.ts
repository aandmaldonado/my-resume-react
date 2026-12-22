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
        recommendations: "Recommendations",
        contact: "Contact",
      },
      hero: {
        status: "Available · Remote or relocation",
        headline: "Senior Backend Engineer & Tech Lead",
        chips: ["Java", "Spring Boot", "Hexagonal Architecture", "Domain-Driven Design", "Spec-Driven Development"],
        lead: "I modernize critical systems, from legacy to scalable platforms. I bridge business and technology, and apply AI where it adds real value, helping teams ship faster and better.",
        location: "Gandía, Spain",
        sticker: "{{years}} years of experience",
        download_cv: "Download CV",
        cv_href: "/cv/CV_Alvaro_Maldonado_EN.pdf",
        contact_button: "Let's talk",
      },
      about: {
        title: "About",
        intro: "I started as a software engineer in Chile, and over {{years}} years I have worked across telecommunications, HR, AI, banking and payments. That mix taught me to understand the business before touching the code. I now live in Gandía and modernize critical systems, leading teams and using AI where it really adds up.",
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
              "Sped up my deliveries by ~30% with a spec-driven AI workflow I built on my own initiative, wired to Jira, Confluence and GitHub through MCPs and custom skills.",
              "Delivered the critical credit-card origination and payment flows (domestic, international and installment debt) in BCI's processor migration: more than 150 features across 17 online channels.",
              "Built the endpoints on the new provider's integration layers (internal libraries, business layer and orchestrators) with DDD and hexagonal architecture.",
              "Protected every production release with automated quality and security controls (shift-left testing and CI/CD) on a critical financial domain."
            ],
            stack: [
              "Java",
              "Spring Boot",
              "PostgreSQL",
              "MongoDB",
              "GitHub Copilot",
              "Gemini",
              "Antigravity",
              "Spock",
              "Karate",
              "ArchUnit",
              "SonarQube",
              "Veracode",
              "OAuth2",
              "Docker",
              "Kubernetes",
              "Jenkins",
              "GitHub Actions",
              "Dynatrace"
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
              "Cut SME bylaws review at Banco de Chile from ~48 h manual work to < 3 s automated response by developing the powers microservice for account onboarding.",
              "Automated legal clause detection in company bylaws against a catalog of more than 70 banking operations.",
              "Avoided paid OCR service costs after benchmarking AWS, Adobe and OCI in a PoC and solving text extraction with Apache PDFBox."
            ],
            stack: [
              "Java",
              "Spring Boot",
              "Oracle DB",
              "GitHub Copilot",
              "JUnit",
              "SonarQube",
              "Veracode",
              "OAuth2",
              "Docker",
              "Kubernetes",
              "Bamboo",
              "AWS",
              "Dynatrace"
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
              "Led the technical design and build of Grupo Falabella's new attendance platform across Chile, Peru and Colombia, replacing a payroll-critical on-premise legacy system.",
              "Decoupled the attendance system from payroll, the employee master, shift schedules and the document manager through a stable-contract API, a vendor-isolated layer and event-driven architecture.",
              "Enabled the first migration wave for ~23,700 employees without halting the attendance system by designing a parallel coexistence with the legacy platform."
            ],
            stack: [
              "Node.js",
              "TypeScript",
              "PL/SQL",
              "Oracle DB",
              "GitHub Copilot",
              "SonarQube",
              "OAuth2",
              "Docker",
              "Kubernetes",
              "GitLab",
              "GCP",
              "Pub/Sub",
              "Apache Kafka"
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
              "Achieved 93.6% accuracy across 50 classes by designing, training and evaluating a multiclass image classification CNN model on AWS.",
              "Built an AWS data curation pipeline from scratch that turned raw videos and images into a labeled dataset through object detection and automated cropping.",
              "Prepared and supervised 7 AI, DevOps and other domain projects as master's theses at INESDI (~30 students), defining scope, tracking progress and reviewing deliverables."
            ],
            stack: [
              "Python",
              "PyTorch",
              "TensorFlow",
              "OpenCV",
              "Scikit-Learn",
              "GitHub Copilot",
              "AWS",
              "SageMaker",
              "Rekognition"
            ]
          },
          {
            company: "NTT DATA",
            position: "Senior Backend Engineer",
            period: "2019 - 2021",
            location: "Chile",
            logo: "/exp/nttdata.jpeg",
            industry: "Payments",
            achievements: [
              "Reduced critical vulnerabilities by ~50% in Transbank's Webpay voids system by making secure code analysis (OWASP and PCI-DSS) a mandatory gate before every release.",
              "Developed new business features and processes on a critical, regulated payments service.",
              "Served as the technical reference for the system during its migration from a monolith to microservices."
            ],
            stack: [
              "Java",
              "Spring Boot",
              "Spring Batch",
              "Oracle DB",
              "JUnit",
              "SonarQube",
              "Fortify",
              "Kiuwan",
              "GitLab"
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
              "Developed new modules and enhancements for Grupo Falabella's corporate HR and Payroll system, improving the employee experience.",
              "Unified HR operations by integrating internal applications with other corporate systems, translating business requirements into production solutions."
            ],
            stack: [
              "Java",
              "Oracle DB",
              "PL/SQL",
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
              "Developed self-service portlets for Movistar Chile's private customer portal (high-traffic, 24/7), from backend integration to the web layer, enabling transactions that previously required phone calls or manual requests.",
              "Collaborated on the gradual migration of portal services running two clusters in parallel between the old and new systems."
            ],
            stack: [
              "Java",
              "Oracle DB",
              "IBM WebSphere",
              "Oracle WebLogic",
              "SonarQube"
            ]
          }
        ]
      },
      education: {
        title: "Education",
        studies: "Studies",
        specialization: "Specialization",
        counter: "educations",
        educations: [
          {
            institution: "LIDR.co",
            degree: "AI4DEVS",
            period: "2025",
            location: "Spain",
            group: "specialization",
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
            group: "specialization",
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
            group: "specialization",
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
            group: "studies",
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
            group: "studies",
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
            group: "studies",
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
        title: "Featured projects",
        challenge: "The challenge",
        solution: "The solution",
        proves: "What I bring",
        projects: [
          {
            id: "bci-core-tarjetas",
            title: "Card processor migration",
            subtitle: "BCI",
            sector: "Banking",
            year: "2024–present",
            icon: "credit-card",
            challenge: "BCI was replacing the processor of its credit cards to guarantee operational continuity and modernize the integration, for individual, corporate and SME clients on app and web.",
            solution: "I went through the end-to-end analysis and design and built endpoints in Java microservices with DDD and hexagonal architecture —internal libraries, business layer and orchestrators—, focusing on critical credit card origination and payment flows (domestic, international and installment debt). On my own initiative I set up a specification-driven development flow with AI, which made my deliveries about 30% faster.",
            proves: "I integrate critical third-party systems without the change leaking to the rest, and I use AI inside the development process itself.",
            metric: "More than 150 features and 17 channels migrated to the new processor",
            flow: ["App and web", "Existing BFFs", "Orchestrators", "Business layer", "Internal libraries", "New vendor API"]
          },
          {
            id: "facultades",
            title: "Motor de Facultades",
            subtitle: "Banco de Chile",
            sector: "Banking",
            year: "2023",
            icon: "scale",
            challenge: "One of the modules in the account onboarding for SME clients. To know which powers each client had, that is, which operations they could do with the bank (from opening checking accounts to operating in foreign trade), the bank reviewed their bylaws manually: about 48 hours per client.",
            solution: "A proof of concept benchmarked AWS, Adobe and OCI OCR services, and text extraction was ultimately solved with Apache PDFBox, avoiding paid license costs. I took part in the design and developed the microservice in Java with Spring Boot: it extracted the bylaws text, detected its legal clauses against a catalog in the database and returned the associated powers, from more than 70 banking operations. Each run was traced.",
            proves: "I can take a business problem through to a backend service, comparing options before choosing the technology.",
            metric: "~48 h of manual review → < 3 s of automatic response",
            flow: ["SME client documentation", "PoC: AWS, Adobe and OCI", "PDF reading with PDFBox", "Java microservice", "Detected legal clauses", "The client's powers"]
          },
          {
            id: "time-attendance",
            title: "Time & Attendance",
            subtitle: "Falabella",
            sector: "HR",
            year: "2022–2023",
            icon: "clock",
            challenge: "Grupo Falabella's attendance system was an on-premise legacy system that payroll and the document manager depended on. Punches reached the central system in hourly loads, with a nightly consolidation in case one was missed, and store managers reported queues at clock-in.",
            solution: "I mapped the current system across the whole group, designed the solution and led the team that built it: an attendance API with stable contracts, a layer per vendor and events on GCP Pub/Sub and Kafka, integrated with payroll, shift schedules and the document manager. The migration was planned in waves, in parallel with the legacy system, and when the vendor pulled out, the change stayed confined to its layer.",
            proves: "I can make sense of a legacy system full of dependencies and design how to migrate it without interrupting operations.",
            metric: "~23,700 employees in Chile, Peru and Colombia, without stopping the attendance process",
            flow: ["Legacy system", "Current-system survey", "Hexagonal design and a layer per vendor", "Events on GCP Pub/Sub and Kafka", "Built by the team", "Migration in waves, in parallel"]
          },
          {
            id: "acuamattic",
            title: "AcuaMattic",
            subtitle: "Neurogenesis IA Technologies",
            sector: "AI",
            year: "2021",
            icon: "brain",
            challenge: "Identify aquarium fish species with computer vision when no suitable public dataset existed: it had to be built from scratch from videos and images.",
            solution: "I built the curation pipelines on AWS that turned the collected videos and images into a labeled dataset: MediaConvert preprocessed the videos, Rekognition detected the fish, and OpenCV cropped the frames from their bounding boxes. Then I designed, trained and evaluated the CNN model in SageMaker and tested its inference.",
            proves: "I cover an applied AI project end to end: from the raw data to the evaluated model.",
            metric: "93.6% accuracy across 50 species",
            flow: ["Fish videos and images", "Upload to S3", "Preprocessing with MediaConvert", "Detection with Rekognition", "Cropping with OpenCV", "Evaluated CNN model"]
          },
          {
            id: "transbank",
            title: "Modernization of Webpay voids",
            subtitle: "Transbank",
            sector: "Payments",
            year: "2019–2021",
            icon: "banknote",
            challenge: "Webpay voids went through a critical monolithic system that had to comply with PCI. It had to be modernized without putting payments at risk.",
            solution: "I developed the voids system and took part in the move from the monolith to microservices, until I became the technical reference for the system. With no pipeline in place, I introduced secure code analysis with Fortify and Kiuwan, according to OWASP and PCI-DSS, as a fixed step before every delivery.",
            proves: "I modernize regulated, high-volume systems, and I put security into the process instead of leaving it for the end.",
            metric: "~50% fewer critical vulnerabilities in Fortify and Kiuwan",
            flow: ["Monolith", "Voids microservices", "Secure code analysis", "Production"]
          }
        ]
      },
      skills: {
        title: "Stack",
        groups: [
          { title: "Services", items: ["Java", "Spring Boot", "Python"] },
          { title: "Development with AI", items: ["GitHub Copilot", "Cursor", "Gemini", "Antigravity"] },
          { title: "Data", items: ["Oracle", "PostgreSQL", "MongoDB"] },
          { title: "Quality", items: ["JUnit", "Spock", "Karate", "ArchUnit", "SonarQube"] },
          { title: "Security", items: ["Fortify", "Kiuwan", "Veracode", "OAuth2"] },
          { title: "DevOps", items: ["Docker", "Kubernetes", "Jenkins", "GitHub Actions", "Dynatrace"] },
          { title: "Cloud", items: ["AWS", "GCP"] },
        ],
      },
      recommendations: {
        counter: "Recommendations",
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
        slogan: "Senior Backend Engineer & Tech Lead",
        made_with: "Designed & Built by almap[i]",
        copyright: "© {year}. ALL RIGHTS RESERVED."
      },
      contact: {
        title: "Contact",
        subtitle: "Are you interested in working together or have a proposal? Contact me!",
        slogan: "Turning business vision into scalable products",
        flipHint: "Tap the card to flip it",
        copy: "Copy email",
        copied: "Copied",
        back: {
          email: "readme.md@almapi.dev",
          linkedin: "@alvaromaldonadopinto",
          github: "@aandmaldonado",
          city: "Gandía, Spain"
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
        recommendations: "Recomendaciones",
        contact: "Contacto",
      },
      hero: {
        status: "Disponible · Remoto o reubicación",
        headline: "Senior Backend Engineer & Tech Lead",
        chips: ["Java", "Spring Boot", "Arquitectura Hexagonal", "Domain-Driven Design", "Spec-Driven Development"],
        lead: "Llevo sistemas críticos del legacy a plataformas modernas y escalables. Alineo negocio y tecnología, y aplico IA donde aporta valor real para que el equipo entregue más y mejor.",
        location: "Gandía, España",
        sticker: "{{years}} años de experiencia",
        download_cv: "Descargar CV",
        cv_href: "/cv/CV_Alvaro_Maldonado_ES.pdf",
        contact_button: "Hablemos",
      },
      about: {
        title: "Sobre mí",
        intro: "Empecé como ingeniero de software en Chile y en {{years}} años he pasado por telecomunicaciones, RRHH, IA, banca y pagos. Esa mezcla me enseñó a entender el negocio antes de tocar el código. Hoy vivo en Gandía y me dedico a modernizar sistemas críticos, liderando equipos y usando la IA donde de verdad suma.",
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
              "Aceleré mis entregas en ~30 % al crear por iniciativa propia un flujo de desarrollo guiado por especificaciones con IA, conectado a Jira, Confluence y GitHub mediante MCPs y skills propias.",
              "Implementé los flujos críticos de originación y pagos de tarjetas de crédito (nacional, internacional y deuda en cuotas) en la migración de la procesadora de BCI (más de 150 funcionalidades y 17 canales online).",
              "Construí endpoints en las capas de integración con el nuevo proveedor (librerías internas, negocio y orquestadores) aplicando DDD y arquitectura hexagonal.",
              "Protegí cada salida a producción integrando controles automáticos de calidad y seguridad (shift-left testing y CI/CD) sobre un dominio financiero crítico."
            ],
            stack: [
              "Java",
              "Spring Boot",
              "PostgreSQL",
              "MongoDB",
              "GitHub Copilot",
              "Gemini",
              "Antigravity",
              "Spock",
              "Karate",
              "ArchUnit",
              "SonarQube",
              "Veracode",
              "OAuth2",
              "Docker",
              "Kubernetes",
              "Jenkins",
              "GitHub Actions",
              "Dynatrace"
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
              "Reduje la revisión de estatutos PYME en Banco de Chile de ~48 h manuales a < 3 s de respuesta automática desarrollando el microservicio de facultades del onboarding de cuentas.",
              "Automaticé la detección de cláusulas legales en estatutos contra un catálogo de más de 70 operaciones bancarias.",
              "Evité costes de servicios OCR de pago tras comparar AWS, Adobe y OCI en una PoC y resolver la extracción con Apache PDFBox."
            ],
            stack: [
              "Java",
              "Spring Boot",
              "Oracle DB",
              "GitHub Copilot",
              "JUnit",
              "SonarQube",
              "Veracode",
              "OAuth2",
              "Docker",
              "Kubernetes",
              "Bamboo",
              "AWS",
              "Dynatrace"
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
              "Lideré el diseño técnico y la construcción de la nueva plataforma de asistencia de Grupo Falabella (Chile, Perú y Colombia), reemplazando un legado on-premise crítico para la nómina.",
              "Desacoplé el sistema de asistencia de la nómina, el maestro de empleados, las mallas de turno y el gestor documental mediante una API con contratos estables, una capa por proveedor y arquitectura orientada a eventos.",
              "Habilité la primera ola de migración para ~23.700 colaboradores sin detener el sistema de asistencia, diseñando una convivencia en paralelo con el legado."
            ],
            stack: [
              "Node.js",
              "TypeScript",
              "PL/SQL",
              "Oracle DB",
              "GitHub Copilot",
              "SonarQube",
              "OAuth2",
              "Docker",
              "Kubernetes",
              "GitLab",
              "GCP",
              "Pub/Sub",
              "Apache Kafka"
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
              "Alcancé un 93,6 % de accuracy sobre 50 clases diseñando, entrenando y evaluando en AWS un modelo CNN de clasificación de imágenes multiclase.",
              "Construí desde cero un pipeline de curado de datos en AWS que transformó vídeos e imágenes en bruto en un dataset etiquetado mediante detección de objetos y recorte automático.",
              "Preparé y supervisé 7 proyectos de IA, DevOps y otras áreas como trabajos de fin de máster en INESDI (~30 alumnos), definiendo alcance, seguimiento y revisión de entregas."
            ],
            stack: [
              "Python",
              "PyTorch",
              "TensorFlow",
              "OpenCV",
              "Scikit-Learn",
              "GitHub Copilot",
              "AWS",
              "SageMaker",
              "Rekognition"
            ]
          },
          {
            company: "NTT DATA",
            position: "Senior Backend Engineer",
            period: "2019 - 2021",
            location: "Chile",
            logo: "/exp/nttdata.jpeg",
            industry: "Pagos",
            achievements: [
              "Reduje en ~50 % las vulnerabilidades críticas del sistema de anulaciones de Webpay (Transbank) al incorporar análisis de código seguro (OWASP y PCI-DSS) como control obligatorio antes de cada entrega.",
              "Desarrollé nuevas funcionalidades y procesos de negocio sobre un servicio de pagos crítico y regulado.",
              "Ejercí como referente técnico del sistema durante su migración del monolito a microservicios."
            ],
            stack: [
              "Java",
              "Spring Boot",
              "Spring Batch",
              "Oracle DB",
              "JUnit",
              "SonarQube",
              "Fortify",
              "Kiuwan",
              "GitLab"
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
              "Desarrollé nuevos módulos y mejoras evolutivas para el Sistema de Personal y Remuneraciones corporativo de Grupo Falabella, mejorando la experiencia de los colaboradores.",
              "Unifiqué la operativa de RRHH integrando aplicaciones internas con otros sistemas corporativos, traduciendo requerimientos de negocio en soluciones en producción."
            ],
            stack: [
              "Java",
              "Oracle DB",
              "PL/SQL",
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
              "Desarrollé portlets de autoservicio para el portal privado de clientes de Movistar Chile (alto tráfico, 24/7), desde la integración backend hasta la capa web, habilitando trámites que antes requerían llamadas o solicitudes manuales.",
              "Colaboré en la migración gradual de los servicios del portal operando dos clústeres en paralelo entre el sistema antiguo y el nuevo."
            ],
            stack: [
              "Java",
              "Oracle DB",
              "IBM WebSphere",
              "Oracle WebLogic",
              "SonarQube"
            ]
          }
        ]
      },
      education: {
        title: "Formación",
        studies: "Estudios",
        specialization: "Especialización",
        counter: "formaciones",
        educations: [
          {
            institution: "LIDR.co",
            degree: "AI4DEVS",
            period: "2025",
            location: "España",
            group: "specialization",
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
            group: "specialization",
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
            group: "specialization",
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
            group: "studies",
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
            group: "studies",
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
            group: "studies",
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
        challenge: "El reto",
        solution: "La solución",
        proves: "Lo que aporto",
        projects: [
          {
            id: "bci-core-tarjetas",
            title: "Migración de la procesadora de tarjetas",
            subtitle: "BCI",
            sector: "Banca",
            year: "2024–hoy",
            icon: "credit-card",
            challenge: "BCI sustituía la procesadora de sus tarjetas de crédito para garantizar la continuidad operativa y modernizar la integración, para clientes personas, empresas y PYME en app y web.",
            solution: "Pasé por el análisis y el diseño de punta a punta y construí endpoints en microservicios Java con DDD y arquitectura hexagonal —librerías internas, capa de negocio y orquestadores—, con foco en los flujos críticos de originación y pagos de tarjetas de crédito (nacional, internacional y deuda en cuotas). Por iniciativa propia monté un flujo de desarrollo guiado por especificaciones con IA, que hizo mis entregas un ~30 % más rápidas.",
            proves: "Integro sistemas críticos de terceros sin que el cambio se filtre al resto, y uso la IA dentro del propio proceso de desarrollo.",
            metric: "Más de 150 funcionalidades y 17 canales migrados a la nueva procesadora",
            flow: ["App y web", "BFF existentes", "Orquestadores", "Capa de negocio", "Librerías internas", "API del nuevo proveedor"]
          },
          {
            id: "facultades",
            title: "Motor de Facultades",
            subtitle: "Banco de Chile",
            sector: "Banca",
            year: "2023",
            icon: "scale",
            challenge: "Uno de los módulos del onboarding de cuentas para clientes PYME. Para saber qué facultades tenía cada cliente, es decir, qué operaciones podía hacer con el banco (de contratar cuentas corrientes a operar en comercio exterior), el banco revisaba manualmente su estatuto: unas 48 horas por cliente.",
            solution: "Una PoC comparó el OCR de AWS, Adobe y OCI, y finalmente se resolvió la extracción con Apache PDFBox evitando costes de licencias. Participé en el diseño y desarrollé el microservicio en Java con Spring Boot: extraía el texto del estatuto, detectaba sus cláusulas legales contra un catálogo en base de datos y devolvía las facultades asociadas, de entre más de 70 operaciones bancarias. Cada procesamiento quedaba trazado.",
            proves: "Sé llevar un problema de negocio a un servicio backend, comparando opciones antes de elegir la tecnología.",
            metric: "~48 h de revisión manual → < 3 s de respuesta automática",
            flow: ["Documentación del cliente PYME", "PoC: AWS, Adobe y OCI", "Lectura del PDF con PDFBox", "Microservicio Java", "Cláusulas legales detectadas", "Facultades del cliente"]
          },
          {
            id: "time-attendance",
            title: "Time & Attendance",
            subtitle: "Falabella",
            sector: "RRHH",
            year: "2022–2023",
            icon: "clock",
            challenge: "El sistema de asistencia de Grupo Falabella era un legado on-premise del que dependían la nómina y el gestor documental. Las marcas llegaban al sistema central en cargas cada hora, con un consolidado nocturno por si se perdía alguna, y los jefes de tienda reportaban filas al marcar.",
            solution: "Hice el levantamiento del sistema actual en todo el grupo, diseñé la solución y lideré al equipo que la construyó: una API de asistencia con contratos estables, una capa por proveedor y eventos en GCP Pub/Sub y Kafka, integrada con la nómina, las mallas de turno y el gestor documental. La migración se planificó por olas, en paralelo con el legado, y cuando el proveedor se retiró, el cambio quedó acotado a su capa.",
            proves: "Sé ordenar un sistema legado lleno de dependencias y diseñar cómo migrarlo sin cortar la operación.",
            metric: "~23.700 colaboradores en Chile, Perú y Colombia, sin detener el proceso de asistencia",
            flow: ["Sistema legado", "Levantamiento del sistema actual", "Diseño hexagonal y capa por proveedor", "Eventos en GCP Pub/Sub y Kafka", "Construcción del equipo", "Migración por olas, en paralelo"]
          },
          {
            id: "acuamattic",
            title: "AcuaMattic",
            subtitle: "Neurogenesis IA Technologies",
            sector: "IA",
            year: "2021",
            icon: "brain",
            challenge: "Identificar especies de peces de acuario con visión artificial cuando no existía un dataset público adecuado: había que construirlo desde cero a partir de vídeos e imágenes.",
            solution: "Creé en AWS los pipelines de curado que convertían los vídeos e imágenes recolectados en un dataset etiquetado: MediaConvert preprocesaba los vídeos, Rekognition detectaba los peces y OpenCV recortaba los frames a partir de sus bounding boxes. Después diseñé, entrené y evalué en SageMaker el modelo CNN y probé su inferencia.",
            proves: "Cubro un proyecto de IA aplicada de principio a fin: de los datos en bruto al modelo evaluado.",
            metric: "93,6 % de accuracy sobre 50 especies",
            flow: ["Vídeos e imágenes de peces", "Carga en S3", "Preprocesado con MediaConvert", "Detección con Rekognition", "Recorte con OpenCV", "Modelo CNN evaluado"]
          },
          {
            id: "transbank",
            title: "Modernización de anulaciones Webpay",
            subtitle: "Transbank",
            sector: "Pagos",
            year: "2019–2021",
            icon: "banknote",
            challenge: "Las anulaciones de Webpay pasaban por un sistema monolítico crítico que debía cumplir PCI. Había que modernizarlo sin poner en riesgo los pagos.",
            solution: "Desarrollé el sistema de anulaciones y participé en el paso del monolito a microservicios, hasta convertirme en el referente técnico del sistema. Como no había pipeline, incorporé el análisis de código seguro con Fortify y Kiuwan, según OWASP y PCI-DSS, como paso fijo antes de cada entrega.",
            proves: "Modernizo sistemas regulados y de alto volumen, y meto la seguridad en el proceso en lugar de dejarla para el final.",
            metric: "~50 % menos de vulnerabilidades críticas en Fortify y Kiuwan",
            flow: ["Monolito", "Microservicios de anulaciones", "Análisis de código seguro", "Producción"]
          }
        ]
      },
      skills: {
        title: "Stack",
        groups: [
          { title: "Servicios", items: ["Java", "Spring Boot", "Python"] },
          { title: "Desarrollo con IA", items: ["GitHub Copilot", "Cursor", "Gemini", "Antigravity"] },
          { title: "Datos", items: ["Oracle", "PostgreSQL", "MongoDB"] },
          { title: "Calidad", items: ["JUnit", "Spock", "Karate", "ArchUnit", "SonarQube"] },
          { title: "Seguridad", items: ["Fortify", "Kiuwan", "Veracode", "OAuth2"] },
          { title: "DevOps", items: ["Docker", "Kubernetes", "Jenkins", "GitHub Actions", "Dynatrace"] },
          { title: "Cloud", items: ["AWS", "GCP"] },
        ],
      },
      recommendations: {
        counter: "Recomendaciones",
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
        slogan: "Senior Backend Engineer & Tech Lead",
        made_with: "Diseñado y construido por almap[i]",
        copyright: "© {year}. TODOS LOS DERECHOS RESERVADOS."
      },
      contact: {
        title: "Contacto",
        subtitle: "¿Te interesa trabajar juntos o tienes una propuesta? ¡Contáctame!",
        slogan: "Transformo visión de negocio en productos escalables",
        flipHint: "Toca la tarjeta para voltearla",
        copy: "Copiar email",
        copied: "Copiado",
        back: {
          email: "readme.md@almapi.dev",
          linkedin: "@alvaromaldonadopinto",
          github: "@aandmaldonado",
          city: "Gandía, España"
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
