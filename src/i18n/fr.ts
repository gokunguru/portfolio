import { automationSkills, bouyguesStack, cloudSkills, networkSkills, openSourceRepos, repos } from './common'
import type { Content } from './types'

export const fr: Content = {
  meta: {
    title: 'Kamil Mandi · Automatisation réseau & sécurité',
    description:
      'Kamil Mandi — Automatisation réseau & sécurité · Agents IA déterministes · DevSecOps. Étudiant ingénieur à l’ESIEA et en MSc Cybersecurity Management & Consulting (ESIEA × SKEMA).',
  },
  a11y: {
    backToTop: 'Retour en haut',
    toggleMenu: 'Ouvrir ou fermer le menu',
    switchLang: 'Langue',
    topology: 'Illustration d’une topologie réseau',
  },
  nav: { about: 'À propos', experience: 'Expérience', projects: 'Projets', skills: 'Compétences', contact: 'Contact' },
  sections: {
    about: { label: '01 · À propos', title: 'Parcours' },
    experience: { label: '02 · Expérience', title: 'Parcours professionnel' },
    projects: { label: '03 · Projets', title: 'Projets phares' },
    skills: { label: '04 · Compétences', title: 'Compétences techniques' },
    contact: { label: '05 · Contact', title: 'Échangeons' },
  },
  hero: {
    status: 'Disponible pour un stage de fin d’études — avril 2027, Paris',
    title: 'Automatisation réseau & sécurité · Agents IA · DevSecOps',
    tagline:
      'J’automatise les réseaux et je conçois des garde-fous déterministes — en transformant configurations d’équipements, modèles YANG, hôtes Linux et workflows d’agents IA en code auditable, testé en dry-run et vérifié en CI.',
  },
  about: {
    text: [
      'Étudiant en dernière année d’école d’ingénieurs à l’ESIEA (spécialité Software Engineering), je poursuis un MSc Cybersecurity Management & Consulting en double diplôme avec SKEMA Business School.',
      'Je travaille à la croisée du réseau, de l’automatisation sécurité et de l’IA de confiance : automatisation multi-constructeurs avec Ansible et Python, contributions open source YANG/IETF, garde-fous déterministes pour agents et pipelines DevSecOps.',
    ],
    extra: 'Membre fondateur du Club Finance de l’ESIEA, pour lequel j’ai réalisé le site web.',
    path: [
      {
        period: '2022 – 2027',
        school: 'ESIEA',
        place: 'Paris, France',
        detail: 'Diplôme d’ingénieur en informatique, spécialité Software Engineering',
      },
      {
        period: 'févr. – juin 2025',
        school: 'Queensland University of Technology',
        place: 'Brisbane, Australie',
        detail: 'Semestre d’échange : Computer Systems and Security, Web Computing, Web Development with Databases',
      },
      {
        period: '2026 – 2027',
        school: 'ESIEA × SKEMA Business School',
        place: 'Paris, France',
        detail:
          'MSc Cybersecurity Management & Consulting : cybersécurité technique, gouvernance, risques et conformité (GRC), management',
      },
    ],
  },
  experience: [
    {
      role: 'Ingénieur automatisation réseau (stage)',
      company: 'Bouygues Telecom Business',
      place: 'Paris, France',
      period: 'avr. 2026 – août 2026',
      points: [
        'Développement d’automatisations Ansible et Python pour des réseaux WAN d’entreprise multi-constructeurs (Cisco, Huawei, Ekinops).',
        'Industrialisation d’audits de conformité à fort volume sur des réseaux multi-sites (QoS, ACL, VLAN, DHCP) et de déploiements automatisés.',
      ],
      stack: bouyguesStack,
    },
    {
      role: 'Assistant ingénieur systèmes et réseaux (stage)',
      company: 'ICMT France',
      place: 'Cergy, France',
      period: 'juil. 2022 – août 2022',
      points: [
        'Déploiement de machines virtuelles et configuration réseau.',
        'Sécurisation des postes de travail, gestion des sauvegardes et support aux utilisateurs.',
        'Contribution à la résolution d’incidents techniques.',
      ],
      stack: ['Virtualisation', 'Réseau', 'Windows', 'Sauvegarde'],
    },
  ],
  projects: {
    featured: {
      ...repos.netopsCopilot,
      badge: 'v0.2.0 · Mesuré IETF agmi · Meta Hackathon',
      description:
        'Agent IA d’automatisation réseau encadré par des garde-fous déterministes : parsing d’intention validé par schéma, dry-run hors ligne sur grammaire constructeur (Cisco IOS, Huawei VRP), relecteur indépendant, approbation humaine, rollback prouvé et journal d’audit HMAC-SHA256 à clé et tête ancrée (v0.2.0 : 10/10 falsifications bloquées au benchmark IETF agmi, 268 tests / 94,6 % couverture). Push vérifié sur un vrai Cisco Catalyst 8000.',
    },
    list: [
      {
        ...repos.compliance,
        description:
          'Audite des configurations Cisco IOS selon des règles de sécurité décrites en YAML et génère un rapport de conformité HTML consolidé. Fonctionne entièrement hors ligne, ce qui permet de tester l’intégralité de l’audit en CI.',
      },
      {
        ...repos.zeroTrust,
        description:
          'Socle AWS Zero Trust en Terraform : VPC segmenté, security groups en moindre privilège, ALB avec WAF, VPC endpoints, logs chiffrés par KMS, CloudTrail, GuardDuty et Security Hub, avec un modèle de menaces.',
      },
      {
        ...repos.intentDrift,
        description:
          'Banc de test multi-agents mesurant la dérive temporelle d’intention sur 5 passages de relais (fenêtres de maintenance ACL simulées), comparant texte libre et contrats structurés valid_until / revert.',
      },
      {
        ...repos.hardening,
        description:
          'Audite un serveur Linux vulnérable, le durcit (SSH, UFW, Fail2ban, auditd), le réanalyse avec Lynis et publie un rapport HTML avant/après depuis un pipeline CI.',
      },
      {
        ...repos.sre,
        description:
          'Provisionne des instances EC2 avec Terraform, puis configure avec Ansible un load balancer Nginx, une API Flask et un monitoring Prometheus, Alertmanager et Grafana. Tests de charge avec Locust.',
      },
      {
        ...repos.ordocare,
        award: 'Technical Award ESIEA 2026',
        description:
          'Application mobile de numérisation d’ordonnances médicales : extraction par OCR, traduction multilingue, rappels de prise et historique. React Native, API Django REST (JWT) et microservice ML FastAPI (TrOCR, NLLB-200) conteneurisés.',
      },
    ],
    openSourceHeading: 'Contributions Open Source & IETF 127',
    openSource: [
      {
        ...openSourceRepos.sorespo,
        badge: 'Fusionnée · Hackathon IETF 127',
        description:
          'Support du Huawei NE40E 8.22.0 VRP ajouté à StratoWeave SORESPO : 34 modules YANG, filtrage de schéma, 3 traductions RFS (BaseConfig, BBInterface, VrfInterface), tests hors ligne et validation lab notconf.',
      },
      {
        ...openSourceRepos.netcalyx,
        badge: 'Approuvée (1/2) · CI 29/29',
        description:
          'Mise à jour du parseur Rust de télémétrie YANG-Push et des fixtures XML selon le draft IETF draft-ietf-nmop-yang-message-broker-integration (telemetry-message-06).',
      },
      {
        ...openSourceRepos.ainetops,
        badge: 'PR ouverte · AINETOPS',
        description:
          'Validation JSON Schema et digest JCS (RFC 8785) / SHA-256, vecteurs de test et workflow CI GitHub Actions pour les interfaces d’agents de gestion réseau à l’IETF.',
      },
      {
        ...openSourceRepos.agmi,
        badge: 'PR ouverte · Scorecard IETF BMWG',
        description:
          'Intégration du journal HMAC-SHA256 à clé et tête ancrée de NetOps Copilot dans la suite de conformité Agent Memory Integrity (agmi).',
      },
    ],
    more: 'Plus de projets sur GitHub',
  },
  skills: [
    { group: 'Réseau', items: networkSkills },
    { group: 'Automatisation & IaC', items: automationSkills },
    {
      group: 'Sécurité',
      items: ['Zero Trust', 'Garde-fous IA', 'Journaux HMAC-SHA256', 'Durcissement Linux', 'Lynis', 'Fail2ban / auditd', 'tfsec / Checkov', 'gitleaks', 'GRC'],
    },
    { group: 'Cloud & Ops', items: cloudSkills },
  ],
  certifications: {
    heading: 'Certifications',
    tag: 'en cours',
    items: [
      { name: 'Cisco CCNA', issuer: 'Cisco' },
      { name: 'Certificat de compétence Analyste en cybersécurité', issuer: 'CNAM' },
    ],
  },
  languages: {
    heading: 'Langues',
    items: [
      { name: 'Français', level: 'Langue maternelle' },
      { name: 'Anglais', level: 'Professionnel — TOEIC 800' },
      { name: 'Arabe', level: 'Oral (dialecte)' },
    ],
  },
  contact: {
    text: 'Je recherche un stage de fin d’études en automatisation réseau, DevSecOps ou sécurité cloud à partir d’avril 2027. Le plus simple pour me joindre : LinkedIn.',
  },
  footer: { backToTop: 'Retour en haut ↑' },
}
