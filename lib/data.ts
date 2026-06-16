export const PROFILE = {
  name: 'Divyal Padalkar',
  role: 'DevOps | SRE | DevSecOps Engineer',
  tagline:
    'Final-year B.E. Computer Engineering student building reliable, automated, and secure infrastructure.',
  summary:
    'I design and operate cloud-native platforms with a focus on automation, reliability, and security. From GitOps-driven Kubernetes delivery to shift-left security pipelines and observability stacks, I turn complex infrastructure into resilient, self-healing systems that ship fast and stay up.',
  email: 'divyalpadalkar@gmail.com',
  phone: '+91 7498841528',
  github: 'https://github.com/divyal27',
  linkedin: 'https://www.linkedin.com/in/divyal-padalkar2704/',
  resume: '/divyal-padalkar-resume.pdf',
} as const

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
]

export const STATS = [
  { value: 1, suffix: '+', label: 'Years Hands-on' },
  { value: 9, suffix: '+', label: 'Projects Delivered' },
  { value: 25, suffix: '+', label: 'Tools Mastered' },
  { value: 35, suffix: '%', label: 'MTTR Reduced' },
]

export type Experience = {
  company: string
  role: string
  period: string
  points: string[]
}

export const EXPERIENCE: Experience[] = [
  {
    company: 'Hisan Labs Pvt. Ltd.',
    role: 'DevOps Intern',
    period: 'Feb 2026 – Present',
    points: [
      'Automated configuration management using Ansible, standardizing provisioning across environments and eliminating manual drift.',
      'Reduced MTTR by ~35% by building centralized observability with the ELK stack and Prometheus for fast root-cause analysis.',
      'Designed GitHub Actions CI/CD workflows for build, test, and deployment, accelerating release cadence with safer rollouts.',
    ],
  },
  {
    company: 'Widesoftech Pvt. Ltd.',
    role: 'Full Stack Web Development Intern',
    period: 'Jan 2026 – Feb 2026',
    points: [
      'Built and deployed the InternMeets platform end-to-end, covering frontend, backend, and production deployment.',
      'Collaborated in an agile team to ship features iteratively with code reviews and continuous integration.',
    ],
  },
]

export type ProjectCategory = 'DevOps' | 'SRE' | 'DevSecOps'

export type Project = {
  title: string
  category: ProjectCategory
  description: string
  tags: string[]
  url: string
}

export const PROJECTS: Project[] = [
  {
    title: 'GitOps-Driven Kubernetes Platform on AWS EKS',
    category: 'DevOps',
    description:
      'A declarative, GitOps-managed Kubernetes platform on AWS EKS with automated sync, environment promotion, and self-healing deployments.',
    tags: ['AWS EKS', 'ArgoCD', 'Kubernetes', 'Helm', 'Terraform'],
    url: 'https://github.com/divyal27/GitOps-driven-Kubernetes-Platform-on-AWS-EKS',
  },
  {
    title: 'Multi-environment CI/CD Pipeline with Feature Environments',
    category: 'DevOps',
    description:
      'Ephemeral feature environments spun up per pull request with full CI/CD across dev, staging, and production.',
    tags: ['GitHub Actions', 'Docker', 'IaC', 'Preview Envs'],
    url: 'https://github.com/divyal27/Multi-environment-ci-cd-Pipeline-with-Feature-Environments',
  },
  {
    title: 'Centralized Observability Platform',
    category: 'DevOps',
    description:
      'Unified metrics, logs, and traces pipeline giving teams a single pane of glass for system health and alerting.',
    tags: ['Prometheus', 'Grafana', 'ELK', 'Alerting'],
    url: 'https://github.com/divyal27/centralized-observability-platform',
  },
  {
    title: 'SlOps SRE Platform',
    category: 'SRE',
    description:
      'An SLO-driven operations platform that tracks error budgets and automates reliability workflows.',
    tags: ['SLO', 'Error Budgets', 'Prometheus', 'Automation'],
    url: 'https://github.com/divyal27/slops-sre-platform',
  },
  {
    title: 'Remidate SlOps',
    category: 'SRE',
    description:
      'Automated remediation engine that detects SLO breaches and triggers self-healing runbooks.',
    tags: ['Auto-remediation', 'Runbooks', 'Reliability'],
    url: 'https://github.com/divyal27/Remidate-SlOps',
  },
  {
    title: 'SRE Capacity Management',
    category: 'SRE',
    description:
      'Capacity planning and forecasting toolkit to right-size infrastructure and avoid saturation incidents.',
    tags: ['Capacity Planning', 'Forecasting', 'Metrics'],
    url: 'https://github.com/divyal27/sre-capacity-manage',
  },
  {
    title: 'Shift-Left Security Pipeline',
    category: 'DevSecOps',
    description:
      'Security embedded into CI/CD with SAST, dependency scanning, and policy gates that fail fast on risk.',
    tags: ['SAST', 'Trivy', 'Policy-as-Code', 'CI/CD'],
    url: 'https://github.com/divyal27/shift-left-security-pipeline',
  },
  {
    title: 'Zero-Trust AWS Network Security Architecture',
    category: 'DevSecOps',
    description:
      'A zero-trust network design on AWS with segmentation, least-privilege access, and continuous verification.',
    tags: ['Zero-Trust', 'AWS', 'IAM', 'Network Security'],
    url: 'https://github.com/divyal27/Zero-Trust-AWS-Network-Security-Architecture',
  },
  {
    title: 'Container Supply Chain Security & Compliance',
    category: 'DevSecOps',
    description:
      'End-to-end container supply chain security with image signing, SBOMs, and compliance enforcement.',
    tags: ['Cosign', 'SBOM', 'Compliance', 'Containers'],
    url: 'https://github.com/divyal27/Container-Supply-Chain-Security-Compliance',
  },
]

export type SkillGroup = {
  category: string
  skills: string[]
}

export const SKILLS: SkillGroup[] = [
  {
    category: 'Cloud & Infrastructure',
    skills: ['AWS', 'EC2', 'EKS', 'VPC', 'IAM', 'Linux'],
  },
  {
    category: 'Containers & Orchestration',
    skills: ['Docker', 'Kubernetes', 'Helm', 'ArgoCD'],
  },
  {
    category: 'CI/CD & GitOps',
    skills: ['GitHub Actions', 'GitOps', 'Jenkins', 'Argo Workflows'],
  },
  {
    category: 'Infrastructure as Code',
    skills: ['Terraform', 'Ansible', 'CloudFormation'],
  },
  {
    category: 'Monitoring & Observability',
    skills: ['Prometheus', 'Grafana', 'ELK Stack', 'Loki'],
  },
  {
    category: 'DevSecOps',
    skills: ['Trivy', 'Cosign', 'SBOM', 'SAST/DAST', 'Zero-Trust'],
  },
  {
    category: 'Languages & Tools',
    skills: ['Python', 'Bash', 'Go', 'Git', 'YAML'],
  },
]

export type Certification = {
  title: string
  issuer: string
  url: string
}

export const CERTIFICATIONS: Certification[] = [
  {
    title: 'Advanced Testing Practices Using AWS DevOps Tools',
    issuer: 'AWS',
    url: 'https://drive.google.com/drive/folders/15PCZX8Go-HusrCVAgdfnacq0mL2Kxfz-?usp=drive_links',
  },
  {
    title: 'Claude Code in Action',
    issuer: 'Anthropic',
    url: 'https://verify.skilljar.com/c/hesv3xyxua4q',
  },
  {
    title: 'Building with the Claude API',
    issuer: 'Anthropic',
    url: 'https://verify.skilljar.com/c/vjyii7gpuzt6',
  },
]
