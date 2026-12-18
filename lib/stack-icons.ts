import {
  siApachekafka,
  siApachetomcat,
  siBamboo,
  siBitbucket,
  siBmcsoftware,
  siCursor,
  siDocker,
  siDynatrace,
  siElasticsearch,
  siFastapi,
  siGithubactions,
  siGithubcopilot,
  siGitlab,
  siGradle,
  siGnubash,
  siGooglegemini,
  siGooglecloud,
  siGooglepubsub,
  siHibernate,
  siHuggingface,
  siJenkins,
  siJsonwebtokens,
  siApachemaven,
  siJunit5,
  siJupyter,
  siKeras,
  siKubernetes,
  siMicropython,
  siMongodb,
  siNodedotjs,
  siNumpy,
  siOpenapiinitiative,
  siOpencv,
  siOwasp,
  siPandas,
  siPostgresql,
  siPython,
  siPytorch,
  siRaspberrypi,
  siScikitlearn,
  siScipy,
  siSonarqubeserver,
  siSplunk,
  siSpring,
  siSpringboot,
  siSpringsecurity,
  siSubversion,
  siSwagger,
  siTensorflow,
  siTypescript,
  type SimpleIcon,
} from "simple-icons"

export type StackIcon = {
  id: string
  alt: string
  /** Inline SVG from simple-icons */
  path?: string
  hex?: string
  /** Local asset under /public */
  src?: string
}

type IconDef =
  | { id: string; alt: string; icon: SimpleIcon; hex?: string }
  | { id: string; alt: string; src: string }

/** Keyword matchers — longer / more specific patterns first */
const ICON_DEFS: { pattern: RegExp; def: IconDef }[] = [
  { pattern: /\bgithub\s*actions\b/i, def: { id: "githubactions", alt: "GitHub Actions", icon: siGithubactions } },
  { pattern: /\bgithub\s*copilot\b|\bcopilot\b/i, def: { id: "githubcopilot", alt: "GitHub Copilot", icon: siGithubcopilot, hex: "#F8FAFC" } },
  { pattern: /\bspring\s*boot\b/i, def: { id: "springboot", alt: "Spring Boot", icon: siSpringboot } },
  { pattern: /\bspring\s*security\b/i, def: { id: "springsecurity", alt: "Spring Security", icon: siSpringsecurity } },
  { pattern: /\bspring\s*(data|batch|jpa)\b/i, def: { id: "spring", alt: "Spring", icon: siSpring } },
  { pattern: /\bhibernate\b|\bjpa\b/i, def: { id: "hibernate", alt: "Hibernate", icon: siHibernate, hex: "#F8FAFC" } },
  { pattern: /\bazure\s*devops\b/i, def: { id: "azuredevops", alt: "Azure DevOps", src: "/stack/azuredevops.svg" } },
  { pattern: /\bsagemaker\b/i, def: { id: "sagemaker", alt: "Amazon SageMaker", src: "/stack/sagemaker.svg" } },
  { pattern: /\brekognition\b/i, def: { id: "rekognition", alt: "Amazon Rekognition", src: "/stack/rekognition.svg" } },
  { pattern: /\bamazon\s*web\s*services\b|\baws\b/i, def: { id: "aws", alt: "Amazon Web Services (AWS)", src: "/stack/amazonwebservices.svg" } },
  { pattern: /\bgoogle\s*cloud\b|\bgcp\b/i, def: { id: "gcp", alt: "Google Cloud Platform", icon: siGooglecloud } },
  { pattern: /\bpub\/?\s*sub\b/i, def: { id: "pubsub", alt: "GCP Pub/Sub", icon: siGooglepubsub } },
  { pattern: /\bapache\s*kafka\b|\bkafka\b/i, def: { id: "kafka", alt: "Apache Kafka", icon: siApachekafka, hex: "#F8FAFC" } },
  { pattern: /\boauth\s*2?\b/i, def: { id: "oauth", alt: "OAuth", src: "/stack/oauth.svg" } },
  { pattern: /\btomcat\b/i, def: { id: "tomcat", alt: "Apache Tomcat", icon: siApachetomcat } },
  { pattern: /\bcontrol-m\b|\bcontrolm\b/i, def: { id: "controlm", alt: "Control-M", icon: siBmcsoftware } },
  { pattern: /\bshell\s*script\b|\bshellscript\b|\bbash\b/i, def: { id: "bash", alt: "Shell Script", icon: siGnubash } },
  { pattern: /\bhugging\s*face\b/i, def: { id: "huggingface", alt: "Hugging Face", icon: siHuggingface } },
  { pattern: /\bscikit[- ]?learn\b/i, def: { id: "scikitlearn", alt: "Scikit-Learn", icon: siScikitlearn } },
  { pattern: /\belasticsearch\b/i, def: { id: "elasticsearch", alt: "Elasticsearch", icon: siElasticsearch } },
  { pattern: /\bsonarqube\b/i, def: { id: "sonarqube", alt: "SonarQube", icon: siSonarqubeserver } },
  { pattern: /\bopenapi\b/i, def: { id: "openapi", alt: "OpenAPI", icon: siOpenapiinitiative } },
  { pattern: /\bswagger\b/i, def: { id: "swagger", alt: "Swagger", icon: siSwagger } },
  { pattern: /\bpostgresql\b|\bpostgres\b/i, def: { id: "postgresql", alt: "PostgreSQL", icon: siPostgresql } },
  { pattern: /\bmongodb\b/i, def: { id: "mongodb", alt: "MongoDB", icon: siMongodb } },
  { pattern: /\bkubernetes\b|\bk8s\b/i, def: { id: "kubernetes", alt: "Kubernetes", icon: siKubernetes } },
  { pattern: /\bdocker\b/i, def: { id: "docker", alt: "Docker", icon: siDocker } },
  { pattern: /\bmatplotlib\b/i, def: { id: "matplotlib", alt: "Matplotlib", src: "/stack/matplotlib.svg" } },
  { pattern: /\bseaborn\b/i, def: { id: "seaborn", alt: "Seaborn", src: "/stack/seaborn.svg" } },
  { pattern: /\bnumpy\b/i, def: { id: "numpy", alt: "NumPy", icon: siNumpy } },
  { pattern: /\bpandas\b/i, def: { id: "pandas", alt: "Pandas", icon: siPandas } },
  { pattern: /\bscipy\b/i, def: { id: "scipy", alt: "SciPy", icon: siScipy } },
  { pattern: /\bmicropython\b/i, def: { id: "micropython", alt: "MicroPython", icon: siMicropython, hex: "#F8FAFC" } },
  { pattern: /\braspberry\s*pi\b/i, def: { id: "raspberrypi", alt: "Raspberry Pi", icon: siRaspberrypi } },
  { pattern: /\bnode\.?js\b/i, def: { id: "nodejs", alt: "Node.js", icon: siNodedotjs } },
  { pattern: /\btypescript\b/i, def: { id: "typescript", alt: "TypeScript", icon: siTypescript } },
  { pattern: /\bpython\b/i, def: { id: "python", alt: "Python", icon: siPython } },
  { pattern: /\bfastapi\b/i, def: { id: "fastapi", alt: "FastAPI", icon: siFastapi } },
  { pattern: /\bpytorch\b/i, def: { id: "pytorch", alt: "PyTorch", icon: siPytorch } },
  { pattern: /\btensorflow\b/i, def: { id: "tensorflow", alt: "TensorFlow", icon: siTensorflow } },
  { pattern: /\bkeras\b/i, def: { id: "keras", alt: "Keras", icon: siKeras } },
  { pattern: /\bopencv\b/i, def: { id: "opencv", alt: "OpenCV", icon: siOpencv } },
  { pattern: /\bjenkins\b/i, def: { id: "jenkins", alt: "Jenkins", icon: siJenkins } },
  { pattern: /\bbitbucket\b/i, def: { id: "bitbucket", alt: "Bitbucket", icon: siBitbucket } },
  { pattern: /\bbamboo\b/i, def: { id: "bamboo", alt: "Bamboo", icon: siBamboo } },
  { pattern: /\bveracode\b/i, def: { id: "veracode", alt: "Veracode", src: "/stack/veracode.svg" } },
  { pattern: /\bgitlab\b/i, def: { id: "gitlab", alt: "GitLab", icon: siGitlab } },
  { pattern: /\bsplunk\b/i, def: { id: "splunk", alt: "Splunk", icon: siSplunk, hex: "#F8FAFC" } },
  { pattern: /\bdynatrace\b/i, def: { id: "dynatrace", alt: "Dynatrace", icon: siDynatrace } },
  { pattern: /\brest\b/i, def: { id: "rest", alt: "REST", src: "/stack/rest.svg" } },
  { pattern: /\bcursor\b/i, def: { id: "cursor", alt: "Cursor", icon: siCursor, hex: "#F8FAFC" } },
  { pattern: /\bantigravity\b/i, def: { id: "antigravity", alt: "Antigravity", src: "/stack/antigravity.svg" } },
  { pattern: /\bspock\b/i, def: { id: "spock", alt: "Spock", src: "/stack/spock.png" } },
  { pattern: /\bkarate\b/i, def: { id: "karate", alt: "Karate", src: "/stack/karate.svg" } },
  { pattern: /\barchunit\b/i, def: { id: "archunit", alt: "ArchUnit", src: "/stack/archunit.png" } },
  { pattern: /\bgemini\b/i, def: { id: "gemini", alt: "Google Gemini", icon: siGooglegemini } },
  { pattern: /\bopenai\b/i, def: { id: "openai", alt: "OpenAI", src: "/stack/openai.svg" } },
  { pattern: /\bjupyter\b/i, def: { id: "jupyter", alt: "Jupyter Notebook", icon: siJupyter } },
  { pattern: /\bgradle\b/i, def: { id: "gradle", alt: "Gradle", icon: siGradle, hex: "#F8FAFC" } },
  { pattern: /\bmaven\b/i, def: { id: "maven", alt: "Maven", icon: siApachemaven } },
  { pattern: /\bjunit\b/i, def: { id: "junit", alt: "JUnit", icon: siJunit5 } },
  { pattern: /\bmockito\b/i, def: { id: "mockito", alt: "Mockito", src: "/stack/mockito.png" } },
  { pattern: /\bjwt\b|json\s*web\s*token/i, def: { id: "jwt", alt: "JSON Web Tokens (JWT)", icon: siJsonwebtokens, hex: "#F8FAFC" } },
  { pattern: /\bfortify\b/i, def: { id: "fortify", alt: "Fortify", src: "/stack/fortify.svg" } },
  { pattern: /\bkiuwan\b/i, def: { id: "kiuwan", alt: "Kiuwan", src: "/stack/kiuwan.png" } },
  { pattern: /\bowasp\b/i, def: { id: "owasp", alt: "OWASP", icon: siOwasp } },
  { pattern: /\bwebsphere\b/i, def: { id: "websphere", alt: "IBM WebSphere", src: "/stack/websphere.svg" } },
  { pattern: /\bweblogic\b/i, def: { id: "weblogic", alt: "Oracle WebLogic", src: "/stack/weblogic.svg" } },
  { pattern: /\bsvn\b|\bsubversion\b/i, def: { id: "subversion", alt: "Subversion", icon: siSubversion } },
  { pattern: /\bjava\b/i, def: { id: "java", alt: "Java", src: "/stack/java.svg" } },
  { pattern: /\bpl\/?sql\b/i, def: { id: "plsql", alt: "PL/SQL", src: "/stack/plsql.svg" } },
  { pattern: /\boracle\b/i, def: { id: "oracle", alt: "Oracle DB", src: "/stack/oracle.svg" } },
]

function toStackIcon(def: IconDef): StackIcon {
  if ("src" in def) {
    return { id: def.id, alt: def.alt, src: def.src }
  }
  return {
    id: def.id,
    alt: def.alt,
    path: def.icon.path,
    hex: def.hex ?? `#${def.icon.hex}`,
  }
}

/**
 * Parses free-text stack entries from the CV and extracts brand icons.
 * Compound strings (e.g. "CI/CD (GitHub Actions, Jenkins)") yield multiple icons.
 */
export function extractStackIcons(stack: string[] | undefined | null): StackIcon[] {
  if (!stack?.length) return []

  const seen = new Set<string>()
  const icons: StackIcon[] = []

  for (const entry of stack) {
    for (const { pattern, def } of ICON_DEFS) {
      if (!pattern.test(entry)) continue
      if (seen.has(def.id)) continue
      seen.add(def.id)
      icons.push(toStackIcon(def))
    }
  }

  return icons
}
