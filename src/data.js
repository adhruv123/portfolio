// All the text on the site lives here. Edit this file to update your portfolio.

export const profile = {
  name: 'Dhruv Antala',
  role: ['Backend Engineer', 'QA and AI Automation'], // the first part is bold
  intro: 'I build reliable web backends and automate repetitive work. I live in Berlin and study at HTW Berlin.',
  status: 'Open to working student (Werkstudent), part-time, and internship opportunities.',
  email: 'dhruvantala789@gmail.com',
  linkedin: 'https://www.linkedin.com/in/dhruv-antala-743810222',
  github: 'https://github.com/adhruv123',
  resume: './Dhruv_Antala_CV.pdf', // the file is in the public folder
}

// The terminal in the hero. It is an illustration of your work, not real output.
// Types: "ok" shows a tick, "info" an arrow, "plain" just text.
export const terminal = [
  {
    command: 'pytest tests/booking',
    output: [
      { type: 'ok', text: 'Same slot booked twice: rejected' },
      { type: 'ok', text: 'Payment calculation checked' },
    ],
  },
  {
    command: 'python route_email.py',
    output: [
      { type: 'info', text: 'Topic found: support' },
      { type: 'ok', text: 'Email sent to the right team' },
    ],
  },
  {
    command: 'kubectl apply -f app.yaml',
    output: [{ type: 'ok', text: 'Java app deployed on AWS EC2' }],
  },
  {
    command: 'whoami',
    output: [{ type: 'plain', text: 'I build it, then I test it' }],
  },
]

export const about = {
  text: 'I started in quality assurance at MosChip Technologies, where I automated tests and manual processes and looked after CI/CD pipelines. Now I build the software too: a court booking platform at Movida Sports Community, alongside my MSc at HTW Berlin.',
  tags: ['Backend development', 'Test automation', 'AI integration', 'CI/CD', 'Python', 'TypeScript'],
  numbers: [
    { value: '1.5 years', label: 'in QA and automation' },
    { value: '400+', label: 'regression jobs monitored' },
    { value: '15+', label: 'developers coordinated with on releases' },
  ],
  focus: [
    {
      icon: 'code',
      title: 'Backend and APIs',
      text: 'REST APIs with clear validation, solid database schemas, sign-in and payments.',
      tags: ['NestJS', 'FastAPI', 'PostgreSQL', 'Stripe'],
    },
    {
      icon: 'shield',
      title: 'Test automation',
      text: 'UI, API and load tests that run in the pipeline and catch problems before a release.',
      tags: ['Pytest', 'Cypress', 'Locust', 'Jenkins'],
    },
    {
      icon: 'spark',
      title: 'AI and workflows',
      text: 'Answers from your own documents, and routine work such as sorting email done automatically.',
      tags: ['RAG', 'LangChain', 'Azure OpenAI', 'n8n'],
    },
  ],
}

// Add a "link" to a project and a GitHub button appears on its card.
export const projects = [
  {
    title: 'Enterprise generative AI platform',
    subtitle: 'Document processing and conversational AI',
    area: 'AI',
    featured: true,
    text: 'Ask a question and get an answer from your own documents, through a documented API running on Azure.',
    points: [
      'Retrieval with LangChain, vector embeddings and pgvector',
      'FastAPI endpoints with authentication, error handling and OpenAPI documentation',
      'Deployed on Azure with Docker, monitoring and central logging',
    ],
    tech: ['Python', 'TypeScript', 'FastAPI', 'Next.js', 'LangChain', 'Azure OpenAI', 'Docker'],
    link: '',
  },
  {
    title: 'AI email automation',
    subtitle: 'Classification and routing with n8n',
    area: 'AI',
    featured: true,
    text: 'Reads each incoming email, works out what it is about and sends it to the right team.',
    points: [
      'Uses the OpenAI API to put each email in a category',
      'Records the key details in Google Sheets for follow-up',
      'Forwards the message to the right department or person',
    ],
    tech: ['n8n', 'OpenAI API', 'Gmail API', 'Google Sheets'],
    link: '',
  },
  {
    title: 'Sports booking test automation',
    subtitle: 'UI and API regression suites',
    area: 'QA',
    text: 'Makes sure a booking site handles slots, cancellations and payments correctly.',
    points: [
      'Tries to book the same slot at the same time',
      'Checks discount codes and payment calculations',
      'Runs in GitHub Actions with Allure reports',
    ],
    tech: ['Pytest', 'Cypress', 'PostgreSQL', 'Allure', 'GitHub Actions'],
    link: '',
  },
  {
    title: 'REST API testing framework',
    subtitle: 'Functional and performance checks',
    area: 'QA',
    text: 'Checks every response against its schema, then puts the API under load.',
    points: [
      'Create, read, update, delete and authorisation tests',
      'Positive, negative and boundary cases',
      'Database checks with SQL and load tests with Locust',
    ],
    tech: ['Python', 'Pytest', 'JSON Schema', 'PostgreSQL', 'Locust', 'Jenkins'],
    link: '',
  },
  {
    title: 'End-to-end shop tests',
    subtitle: 'E-commerce test automation',
    area: 'QA',
    text: 'Follows a shopper from registration to order confirmation, in the browser and through the API.',
    points: ['Data-driven tests with Cypress and Pytest', 'Allure reports built into the pipeline'],
    tech: ['Cypress', 'Pytest', 'TypeScript', 'Allure', 'Jenkins'],
    link: '',
  },
  {
    title: 'CI/CD pipeline for a Java app',
    subtitle: 'From commit to cloud',
    area: 'DevOps',
    text: 'Builds, checks and deploys an authentication app to AWS EC2.',
    points: ['Maven builds with SonarQube quality checks', 'Deployment with Docker and Kubernetes'],
    tech: ['Java', 'Maven', 'SonarQube', 'Docker', 'Kubernetes', 'AWS'],
    link: '',
  },
  {
    title: 'Real-time chat app',
    subtitle: 'Private and group messaging',
    area: 'Web',
    text: 'Chats with live updates, user profiles and saved history.',
    points: ['Live messages with Socket.IO', 'Sign-in with JWT authentication'],
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.IO'],
    link: '',
  },
]

export const skills = [
  { name: 'Programming', items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'Java', 'C', 'C++', 'Bash'] },
  { name: 'Backend and APIs', items: ['NestJS', 'FastAPI', 'Node.js', 'Express', 'REST APIs', 'OpenAPI', 'Firebase', 'Stripe'] },
  { name: 'AI and automation', items: ['Azure OpenAI', 'OpenAI API', 'LangChain', 'RAG', 'pgvector', 'n8n', 'RPA', 'GitHub Copilot'] },
  { name: 'Testing', items: ['Pytest', 'Cypress', 'Locust', 'Allure', 'JSON Schema', 'Regression testing', 'Functional testing', 'JIRA'] },
  { name: 'Frontend and data', items: ['React', 'Next.js', 'Tailwind CSS', 'PostgreSQL', 'TypeORM', 'MongoDB'] },
  { name: 'Cloud and DevOps', items: ['Docker', 'Kubernetes', 'Jenkins', 'GitHub Actions', 'AWS', 'Azure', 'Linux', 'Git', 'GitLab', 'Maven', 'SonarQube', 'Trivy', 'Nexus', 'LSF'] },
]

export const experience = [
  {
    role: 'Backend Engineer',
    company: 'Movida Sports Community',
    place: 'Berlin, Germany',
    dates: '10/2026 – present',
    badge: 'Current',
    points: [
      'Developing a sports facility and court booking platform from scratch.',
      'Building NestJS and TypeScript REST APIs with validation, availability scheduling and booking conflict prevention.',
      'Designing the PostgreSQL schemas and relationships.',
      'Integrating Firebase authentication and Stripe checkout.',
      'Building the responsive frontend with Next.js and Tailwind CSS.',
    ],
  },
  {
    role: 'QA and Automation Engineer',
    company: 'MosChip Technologies',
    place: 'Ahmedabad, India',
    dates: '12/2024 – 06/2026',
    points: [
      'Designed and maintained Jenkins CI/CD pipelines and reusable frameworks for build, test and validation.',
      'Developed Python test automation and RPA that cut repetitive manual work.',
      'Monitored 400+ regression jobs and built a SQL dashboard for job execution and node health.',
      'Coordinated releases with a team of 15+ developers.',
      'Prepared the quality reports management used to decide on releases.',
    ],
  },
]

export const education = [
  {
    degree: 'MSc Professional IT Business and Digitalization',
    school: 'HTW Berlin',
    place: 'Berlin, Germany',
    dates: '10/2026 – present',
    text: 'IT management, digital transformation, software development and data-driven processes.',
  },
  {
    degree: 'B.Tech in Computer Engineering',
    school: 'Dharmsinh Desai University',
    place: 'Nadiad, India',
    dates: '09/2021 – 05/2025',
    text: 'Software development, programming, databases and web technologies.',
  },
]

export const languages = [
  { name: 'English', level: 'B2', note: 'Professional working proficiency' },
  { name: 'German', level: 'B1', note: 'Conversational' },
]
