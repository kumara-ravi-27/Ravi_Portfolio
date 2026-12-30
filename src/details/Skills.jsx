import React, { useState } from 'react';
import './Skills.css';

const skillCategories = [
  { id: 'all', label: 'All Disciplines' },
  { id: 'cloud', label: 'Cloud & Infrastructure' },
  { id: 'devops', label: 'CI/CD & Automation' },
  { id: 'obs', label: 'Observability & Security' },
  { id: 'data', label: 'Databases & Persistence' }
];

const technicalCompetencies = [
  {
    category: 'cloud',
    title: 'Cloud & Container Platforms',
    badge: 'Core Infrastructure',
    icon: '☁️',
    desc: 'Production-grade hybrid infrastructure, multi-cluster provisioning, and container runtime orchestration.',
    skills: ['AWS (EC2, ECR, EKS)', 'Red Hat OpenShift (oc)', 'Kubernetes (kubectl, k3s)', 'NCP / NCS', 'Docker', 'Podman']
  },
  {
    category: 'devops',
    title: 'CI/CD, GitOps & Helm Packaging',
    badge: 'Delivery Pipelines',
    icon: '⚡',
    desc: 'Declarative GitOps workflows, automated artifact/image promotion, Helm 3 releases, and zero-downtime rollouts.',
    skills: ['NCD (Git & Repo)', 'Helm 3', 'GitLab CI/CD', 'GitHub Actions', 'Quay Registry', 'Harbor', 'Bash / Linux CLI']
  },
  {
    category: 'obs',
    title: 'Monitoring, Telemetry & Alerting',
    badge: 'Observability',
    icon: '📊',
    desc: 'End-to-end cluster monitoring, metric ingestion pipelines, proactive alerting, and log diagnostics.',
    skills: ['Prometheus', 'Grafana', 'ELK / EFK Stack', 'SNMPv3 Alarms', 'Liveness / Readiness Probes', 'Log Diagnostics']
  },
  {
    category: 'obs',
    title: 'Service Mesh, Security & DR',
    badge: 'Platform Hardening',
    icon: '🛡️',
    desc: 'Zero-trust ingress routing, automated TLS certificates, secret management, IAM, and scheduled backup/restore.',
    skills: ['Istio Service Mesh', 'CITM Ingress', 'cert-manager', 'HashiCorp Vault', 'Keycloak (IAM)', 'CBUR Backup (SFTP)']
  },
  {
    category: 'data',
    title: 'Cloud-Native Databases & Caching',
    badge: 'Persistence',
    icon: '🗄️',
    desc: 'High-availability relational clustering, in-memory caches, automated state backups, and SQL performance tuning.',
    skills: ['CloudNativePG (PostgreSQL)', 'Redis Cluster', 'MariaDB', 'pgAdmin4', 'Query Optimization']
  }
];

const devopsProjects = [
  {
    tag: 'CI/CD & GitOps • Telecom Cloud',
    title: 'End-to-End CI/CD Pipeline & Platform Operations (NCD + NCOM)',
    stack: ['NCD Git', 'NCD Repo', 'NCOM', 'Helm 3', 'Kubernetes', 'OpenShift', 'Harbor / Quay', 'CBUR'],
    highlights: [
      'Architected and operated declarative GitOps delivery workflows using Nokia Continuous Delivery (NCD Git & NCD Repo) and Nokia Cloud Operations Manager (NCOM) across multi-region clusters (USA, Spain, Germany).',
      'Automated Helm 3 chart packaging, versioned container image management via Quay and Harbor registries, and controlled production promotion pipelines.',
      'Integrated CloudNativePG (PostgreSQL), Redis Cluster, MariaDB, Istio Service Mesh, CITM ingress routing, cert-manager TLS automation, HashiCorp Vault secrets, and Keycloak IAM.',
      'Implemented scheduled CBUR backup and restore pipelines over SFTP with full validation checks and zero-downtime Method of Procedure (MOP) rollback plans.'
    ]
  },
  {
    tag: 'Container Orchestration • Enterprise',
    title: 'Multi-Region Microservices Deployment & Observability',
    stack: ['AWS EKS', 'AWS ECR', 'OpenShift', 'Docker / Podman', 'Prometheus', 'Grafana', 'Bash'],
    highlights: [
      'Deployed and maintained containerized enterprise microservices across 15+ staging and production regions (India, UK, USA) on AWS EKS and Red Hat OpenShift.',
      'Built automated provisioning and deployment shell scripts that cut environment setup time by ~6 hours per release cycle.',
      'Configured Prometheus metric scraping, Grafana dashboards, and health probes to detect pod restarts, latency spikes, and socket timeouts before SLA impact.',
      'Tuned backend database queries and indexing workflows, improving execution speeds by ~40% (Infosys Exceptional Delivery Award, 2023).'
    ]
  }
];

const softSkillsList = [
  { icon: '🌐', title: 'Global Operations', desc: 'Cross-timezone engineering coordination across USA, Germany, and Spain shifts.' },
  { icon: '🛡️', title: 'Strict MOP Adherence', desc: 'Zero-downtime Method of Procedure (MOP) authoring, peer validation, and controlled execution.' },
  { icon: '🔍', title: 'Incident RCA', desc: 'Deep diagnostics across container logs, network policies, ingress traces, and pod crashes.' },
  { icon: '🤝', title: 'Release Ownership', desc: 'Clear coordination between development, security, platform, and operations teams.' }
];

const Skills = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredSkills = activeFilter === 'all'
    ? technicalCompetencies
    : technicalCompetencies.filter((item) => item.category === activeFilter);

  return (
    <main className="skills-page-container">
      {/* Header */}
      <header className="skills-hero">
        <div className="hero-pill">Engineering Matrix</div>
        <h1 className="skills-title">DevOps Skills &amp; CI/CD Projects</h1>
        <p className="skills-subtitle">
          Carrier-grade cloud deployments, Kubernetes &amp; OpenShift orchestration, GitOps CI/CD pipelines, and high-availability platform engineering.
        </p>

        <nav className="filter-nav" aria-label="Skill Filter Tabs">
          {skillCategories.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`filter-btn ${activeFilter === tab.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </header>

      {/* Skills Grid */}
      <section className="skills-showcase-grid">
        {filteredSkills.map((domain, index) => (
          <article className="skill-card-modern" key={index}>
            <div className="card-top">
              <span className="domain-icon">{domain.icon}</span>
              <span className="domain-badge">{domain.badge}</span>
            </div>
            <h2 className="domain-title">{domain.title}</h2>
            <p className="domain-desc">{domain.desc}</p>
            <div className="tags-cluster">
              {domain.skills.map((skill, sIdx) => (
                <span key={sIdx} className="modern-tag">{skill}</span>
              ))}
            </div>
          </article>
        ))}
      </section>

      {/* DevOps & CI/CD Projects Section (Merged) */}
      <section className="projects-merged-section" id="devops-projects">
        <div className="section-head">
          <span className="hero-pill">Production Delivery</span>
          <h2>CI/CD &amp; DevOps Projects</h2>
        </div>

        <div className="projects-grid">
          {devopsProjects.map((project, idx) => (
            <article className="project-card" key={idx}>
              <div className="project-meta">
                <span className="project-tag">{project.tag}</span>
              </div>
              <h3 className="project-heading">{project.title}</h3>
              <div className="tags-cluster project-stack-row">
                {project.stack.map((tech, tIdx) => (
                  <span key={tIdx} className="modern-tag">{tech}</span>
                ))}
              </div>
              <ul className="project-bullet-list">
                {project.highlights.map((bullet, bIdx) => (
                  <li key={bIdx} className="project-bullet-item">{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Operational Strengths */}
      <section className="operational-section">
        <div className="section-head">
          <span className="hero-pill">Production Mindset</span>
          <h2>Operational &amp; Incident Execution</h2>
        </div>
        <div className="operational-grid">
          {softSkillsList.map((item, idx) => (
            <div className="operational-card" key={idx}>
              <span className="op-icon">{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Skills;