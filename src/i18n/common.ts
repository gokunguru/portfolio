// Language-independent data: proper nouns, URLs, tech stacks and the
// terminal sample. Everything translatable lives in en.ts / fr.ts.
export const common = {
  name: 'Kamil Mandi',
  initials: 'KM',
  copyright: '© 2026 Kamil Mandi',
  github: { label: 'GitHub', url: 'https://github.com/gokunguru' },
  linkedin: { label: 'LinkedIn', url: 'https://www.linkedin.com/in/kamil-mandi/' },
  terminal: {
    prompt: '$',
    command: 'ansible-playbook audit.yml',
    ok: 'ok',
    result: '=42 changed=0 failed=0',
    verdict: '✓ compliant',
  },
  langLabels: { fr: 'FR', en: 'EN' },
}

const gh = (repo: string) => `https://github.com/gokunguru/${repo}`

export const repos = {
  netopsCopilot: {
    name: 'netops-copilot',
    repo: gh('netops-copilot'),
    stack: ['Python', 'Muse Spark', 'FastAPI', 'Netmiko', 'Ansible', 'HMAC-SHA256', 'Docker', 'GitHub Actions'],
  },
  ordocare: { name: 'OrdoCare', repo: gh('Ordocare'), stack: ['React Native', 'Django REST', 'FastAPI', 'TrOCR', 'NLLB-200', 'Docker'] },
  compliance: {
    name: 'network-compliance-ansible',
    repo: gh('network-compliance-ansible'),
    stack: ['Ansible', 'Jinja2', 'ansible-lint', 'gitleaks', 'GitHub Actions'],
  },
  zeroTrust: {
    name: 'secure-multicloud-zero-trust',
    repo: gh('secure-multicloud-zero-trust'),
    stack: ['Terraform', 'AWS', 'tfsec', 'Checkov', 'gitleaks'],
  },
  hardening: { name: 'audit-hardening', repo: gh('audit-hardening'), stack: ['Ansible', 'Lynis', 'Docker', 'GitHub Actions'] },
  intentDrift: {
    name: 'agent-intent-drift',
    repo: gh('agent-intent-drift'),
    stack: ['Python', 'Multi-Agent Systems', 'Structured Handoffs', 'pytest'],
  },
  sre: { name: 'SRE-toolkit', repo: gh('SRE-toolkit'), stack: ['Terraform', 'Ansible', 'AWS', 'Prometheus', 'Grafana', 'Locust'] },
}

export const openSourceRepos = {
  sorespo: {
    name: 'stratoweave/sorespo · PR #394',
    repo: 'https://github.com/stratoweave/sorespo/pull/394',
    stack: ['Acton', 'YANG / NETCONF', 'Huawei VRP', 'notconf', 'yanglint'],
  },
  netcalyx: {
    name: 'network-analytics/NetCalyx · PR #121',
    repo: 'https://github.com/network-analytics/NetCalyx/pull/121',
    stack: ['Rust', 'YANG-Push', 'IETF NMOP', 'telemetry-message-06'],
  },
  ainetops: {
    name: 'agentic-network-management/agent-schema-interfaces · PR #1',
    repo: 'https://github.com/agentic-network-management/agent-schema-interfaces/pull/1',
    stack: ['JSON Schema', 'JCS / SHA-256', 'Python', 'GitHub Actions'],
  },
  agmi: {
    name: 'tech4biz-yasha/agent-memory-integrity · PR #17',
    repo: 'https://github.com/tech4biz-yasha/agent-memory-integrity/pull/17',
    stack: ['IETF BMWG agmi', 'HMAC-SHA256', 'Tamper Evidence', 'Python'],
  },
}

export const bouyguesStack = ['Ansible', 'Python', 'Cisco IOS', 'Huawei VRP', 'Ekinops']
export const networkSkills = ['Cisco IOS', 'Huawei VRP', 'Ekinops', 'YANG / NETCONF', 'YANG-Push', 'OSPF / EIGRP', 'VLAN / STP', 'QoS / ACL', 'Containerlab', 'FRRouting']
export const automationSkills = ['Ansible', 'Molecule', 'Python', 'FastAPI', 'Terraform', 'Jinja2', 'Bash', 'GitHub Actions', 'GitLab CI', 'Git']
export const cloudSkills = ['AWS (VPC, EC2, IAM, WAF)', 'GuardDuty / CloudTrail', 'Azure', 'Docker', 'Nginx', 'Prometheus', 'Grafana', 'Alertmanager']
