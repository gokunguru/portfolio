import { automationSkills, bouyguesStack, cloudSkills, networkSkills, openSourceRepos, repos } from './common'
import type { Content } from './types'

export const en: Content = {
  meta: {
    title: 'Kamil Mandi · Network & Security Automation',
    description:
      'Kamil Mandi — Network & Security Automation · Deterministic AI Agents · DevSecOps. Engineering student at ESIEA and MSc Cybersecurity Management & Consulting (ESIEA × SKEMA).',
  },
  a11y: {
    backToTop: 'Back to top',
    toggleMenu: 'Toggle menu',
    switchLang: 'Language',
    topology: 'Network topology illustration',
  },
  nav: { about: 'About', experience: 'Experience', projects: 'Projects', skills: 'Skills', contact: 'Contact' },
  sections: {
    about: { label: '01 · About', title: 'Background' },
    experience: { label: '02 · Experience', title: 'Where I’ve worked' },
    projects: { label: '03 · Projects', title: 'Selected work' },
    skills: { label: '04 · Skills', title: 'What I work with' },
    contact: { label: '05 · Contact', title: 'Let’s talk' },
  },
  hero: {
    status: 'Open to a final-year internship — April 2027, Paris',
    title: 'Network & Security Automation · AI Agents · DevSecOps',
    tagline:
      'I automate networks and build deterministic security guardrails — turning device configs, YANG models, Linux hosts and AI agent workflows into code that is audited, dry-run tested and verified in CI.',
  },
  about: {
    text: [
      'Final-year engineering student at ESIEA (Software Engineering), currently completing an MSc in Cybersecurity Management & Consulting through a double degree with SKEMA Business School.',
      'My work sits where networking, security automation and trustworthy AI meet: multi-vendor Ansible and Python automation, IETF YANG open-source contributions, deterministic agent guardrails and DevSecOps pipelines.',
    ],
    extra: 'Founding member of the ESIEA Finance Club, for which I built the website.',
    path: [
      {
        period: '2022 – 2027',
        school: 'ESIEA',
        place: 'Paris, France',
        detail: 'Engineering degree in Computer Science — Software Engineering',
      },
      {
        period: 'Feb – Jun 2025',
        school: 'Queensland University of Technology',
        place: 'Brisbane, Australia',
        detail: 'Exchange semester — Computer Systems and Security, Web Computing, Web Development with Databases',
      },
      {
        period: '2026 – 2027',
        school: 'ESIEA × SKEMA Business School',
        place: 'Paris, France',
        detail: 'MSc Cybersecurity Management & Consulting — technical security, governance, risk & compliance, management',
      },
    ],
  },
  experience: [
    {
      role: 'Network Automation Engineer (Intern)',
      company: 'Bouygues Telecom Business',
      place: 'Paris, France',
      period: 'Apr 2026 – Aug 2026',
      points: [
        'Built Ansible and Python automation for enterprise WAN networks in multi-vendor environments (Cisco, Huawei, Ekinops).',
        'Industrialized high-volume compliance audits across multi-site networks (QoS, ACL, VLAN, DHCP) and automated deployments.',
      ],
      stack: bouyguesStack,
    },
    {
      role: 'Systems & Network Engineering Assistant (Intern)',
      company: 'ICMT France',
      place: 'Cergy, France',
      period: 'Jul 2022 – Aug 2022',
      points: [
        'Deployed and configured virtual machines and network settings.',
        'Hardened workstations, managed backups and supported users.',
        'Contributed to the resolution of technical incidents.',
      ],
      stack: ['Virtualization', 'Networking', 'Windows', 'Backup'],
    },
  ],
  projects: {
    featured: {
      ...repos.netopsCopilot,
      badge: 'v0.2.0 · IETF agmi measured · Meta Hackathon',
      description:
        'Network automation AI agent with deterministic safety guardrails: schema-validated intent parsing, offline vendor-grammar dry-run (Cisco IOS, Huawei VRP), independent reviewer escalation, human approval, proven rollback and an HMAC-SHA256 keyed, epoch-anchored audit journal (v0.2.0, all 10 tamper tests caught on the IETF agmi benchmark, 268 tests / 94.6% coverage). Verified push on a real Cisco Catalyst 8000.',
    },
    list: [
      {
        ...repos.compliance,
        description:
          'Audits Cisco IOS configurations against YAML-defined security rules and builds a consolidated HTML compliance report. Runs fully offline, so the whole audit is tested in CI.',
      },
      {
        ...repos.zeroTrust,
        description:
          'Zero Trust AWS foundation in Terraform: segmented VPC, least-privilege security groups, ALB with WAF, VPC endpoints, KMS-encrypted logs, CloudTrail, GuardDuty and Security Hub, plus a threat model.',
      },
      {
        ...repos.intentDrift,
        description:
          'Multi-agent evaluation harness measuring temporal intent drift across 5 agent handoffs on simulated router maintenance windows, comparing free-text handoffs against structured valid_until / revert contracts.',
      },
      {
        ...repos.hardening,
        description:
          'Audits a vulnerable Linux host, hardens it (SSH, UFW, Fail2ban, auditd), re-scans it with Lynis and publishes a before/after HTML report from a CI pipeline.',
      },
      {
        ...repos.sre,
        description:
          'Provisions EC2 instances with Terraform, then configures an Nginx load balancer, a Flask API and Prometheus, Alertmanager and Grafana monitoring with Ansible. Load-tested with Locust.',
      },
      {
        ...repos.ordocare,
        award: 'Technical Award ESIEA 2026',
        description:
          'Mobile app that digitizes medical prescriptions: OCR extraction, multilingual translation, medication reminders and history. React Native front end, Django REST API with JWT, and a FastAPI ML service (TrOCR, NLLB-200), containerized.',
      },
    ],
    openSourceHeading: 'Open Source & IETF 127 Contributions',
    openSource: [
      {
        ...openSourceRepos.sorespo,
        badge: 'Merged · IETF 127 Hackathon',
        description:
          'Added Huawei NE40E 8.22.0 VRP support to StratoWeave SORESPO: 34 YANG modules, schema filtering, 3 RFS translations (BaseConfig, BBInterface, VrfInterface), offline tests and notconf lab validation.',
      },
      {
        ...openSourceRepos.netcalyx,
        badge: 'Approved (1/2) · 29/29 CI',
        description:
          'Updated the Rust YANG-Push telemetry parser and XML fixtures to align with IETF draft-ietf-nmop-yang-message-broker-integration (telemetry-message-06).',
      },
      {
        ...openSourceRepos.ainetops,
        badge: 'Open PR · AINETOPS',
        description:
          'Built the JSON Schema and RFC 8785 JCS / SHA-256 digest validator, test vectors and GitHub Actions CI workflow for IETF agentic network management interfaces.',
      },
      {
        ...openSourceRepos.agmi,
        badge: 'Open PR · IETF BMWG Scorecard',
        description:
          'Integrated NetOps Copilot’s HMAC-SHA256 keyed and epoch-anchored journal into the Agent Memory Integrity (agmi) conformance suite.',
      },
    ],
    more: 'More on GitHub',
  },
  skills: [
    { group: 'Network', items: networkSkills },
    { group: 'Automation & IaC', items: automationSkills },
    {
      group: 'Security',
      items: ['Zero Trust', 'Agent Guardrails', 'HMAC-SHA256 Logs', 'Linux hardening', 'Lynis', 'Fail2ban / auditd', 'tfsec / Checkov', 'gitleaks', 'GRC'],
    },
    { group: 'Cloud & Ops', items: cloudSkills },
  ],
  certifications: {
    heading: 'Certifications',
    tag: 'in progress',
    items: [
      { name: 'Cisco CCNA', issuer: 'Cisco' },
      { name: 'Cybersecurity Analyst certificate', issuer: 'CNAM' },
    ],
  },
  languages: {
    heading: 'Languages',
    items: [
      { name: 'French', level: 'Native' },
      { name: 'English', level: 'Professional — TOEIC 800' },
      { name: 'Arabic', level: 'Spoken (dialect)' },
    ],
  },
  contact: {
    text: 'Looking for a final-year internship in network automation, DevSecOps or cloud security from April 2027. The best way to reach me is LinkedIn.',
  },
  footer: { backToTop: 'Back to top ↑' },
}
