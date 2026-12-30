import React from 'react';
import './AboutMe.css';
import profilePic from '../assets/Ravi_pic.jpg';

const educationData = [
  {
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Engineering & Technology',
    institution: 'V R Siddhartha Engineering College',
    period: '2017 – 2021',
    grade: '7.23 CGPA',
    status: 'Graduated',
    icon: '🎓',
    highlights: [
      'Comprehensive foundation in computer systems, algorithms, database architectures, and distributed systems.',
      'Active leadership in NCC and student technical initiatives, system modeling, and academic software projects.'
    ]
  },
  {
    degree: 'Intermediate (10+2 / Pre-University)',
    field: 'Mathematics, Physics & Chemistry (MPC)',
    institution: 'Narayana Junior College',
    period: '2015 – 2017',
    grade: '975 / 1000',
    status: 'Completed',
    icon: '🏛️',
    highlights: [
      'Intensive STEM curriculum emphasizing advanced mathematics, analytical reasoning, and scientific problem-solving.',
      'Participated in competitive academic assessments and foundational engineering entrance preparations.'
    ]
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    field: 'General High School Curriculum',
    institution: 'The Giddalur Public School',
    period: '2015',
    grade: '9.3 GPA',
    status: 'Completed',
    icon: '🏫',
    highlights: [
      'Graduated with distinction across foundational sciences, languages, and mathematical principles.',
      'Engaged in co-curricular competitions, science fairs, and school team events.'
    ]
  }
];

const AboutMe = () => {
  return (
    <main className="about-page-container">
      {/* Profile Header */}
      <section className="about-card" id="about-me">
        <div className="card-badge">Profile Overview</div>
        <h1>About Me</h1>
        <div className="profile-section">
          <img src={profilePic} alt="Thota Ravi Kumar" className="profile-pic" />
          <div className="profile-text">
            <p>
              I'm <strong>Thota Ravi Kumar</strong>, a Senior DevOps &amp; Cloud Integration Engineer specializing in
              carrier-grade platform deployments, Kubernetes orchestration, and cloud-native automation.
              Experienced in mission-critical environments, I combine technical precision with proven leadership,
              disciplined execution, and collaborative problem-solving.
            </p>
            <div className="profile-meta-info">
              <span>📍 <strong>Location:</strong> Hyderabad, Telangana, India</span>
              <span>✉️ <strong>Email:</strong> ravikumarthota1998@gmail.com</span>
            </div>
          </div>
        </div>
      </section>

      {/* Executive Summary */}
      <section className="about-card" id="executive-summary">
        <div className="card-badge">Summary</div>
        <h2>Executive Summary</h2>
        <p className="summary-text">
          Senior DevOps &amp; Cloud Integration Engineer with 5+ years of experience delivering scalable infrastructure
          and production integrations across <strong>AWS, OpenShift, Kubernetes, and Nokia Cloud Platforms (NCP/NCS)</strong>.
          Proven track record in deploying complex telecom microservices (NCOM, NCD), authoring zero-downtime Methods of Procedure (MOPs),
          and automating disaster recovery pipelines. Honored with the <em>Infosys Exceptional Delivery Award (2023)</em> for
          optimizing database performance and query execution speeds by 40%.
        </p>
      </section>

      {/* Experience Grid */}
      <div className="about-exp-grid">
        <section className="about-card" id="life-at-infinite">
          <div className="card-badge">Current Experience • Dec 2025 – Present</div>
          <h2>Infinite Computer Solutions (Client: Nokia)</h2>
          <ul className="highlights-list">
            <li>
              Collaborated with <strong>global telecom and enterprise clients</strong> through Nokia across the USA, Germany, and Spain.
            </li>
            <li>
              Managed and configured <strong>secure remote environments</strong> using Cisco AnyConnect VPN, RDP, and Nokia RAS for uninterrupted connectivity.
            </li>
            <li>
              Ensured high service availability by adhering to project-specific <strong>security protocols and operational SOPs/MOPs</strong>.
            </li>
            <li>
              Delivered proactive cross-cultural communication and strict adherence to global compliance standards.
            </li>
            <li>
              Provided operational support and critical troubleshooting across <strong>multi-time-zone rotational shifts</strong> to meet stringent client SLAs.
            </li>
          </ul>
        </section>

        <section className="about-card" id="life-at-infosys">
          <div className="card-badge">Previous Experience • Nov 2021 – Nov 2025</div>
          <h2>Infosys Limited</h2>
          <ul className="highlights-list">
            <li>Managed enterprise microservices (APIHub, CoHTTP, FEEM, FEEMNode) across 10+ staging and production environments.</li>
            <li>Handled high-availability deployments across 15+ global production regions (India, UK, USA) with Docker, Podman, and OpenShift.</li>
            <li>Optimized APIHub environment setup scripts, reducing developer provisioning time by 6 hours per deployment.</li>
            <li>Participated actively in knowledge-sharing forums, mentorship, and team hackathons.</li>
          </ul>
        </section>
      </div>

      {/* Education Timeline (Merged inside AboutMe) */}
      <section className="about-card" id="education">
        <div className="card-badge">Academic Journey</div>
        <h2>Education &amp; Qualifications</h2>
        <div className="edu-timeline">
          {educationData.map((item, index) => (
            <div className="edu-timeline-item" key={index}>
              <div className="edu-timeline-marker">
                <span className="edu-marker-icon">{item.icon}</span>
              </div>

              <article className="edu-card">
                <div className="edu-card-header">
                  <div>
                    <div className="edu-badges-row">
                      <span className="edu-badge">{item.status}</span>
                      <span className="edu-grade-badge">{item.grade}</span>
                    </div>
                    <h3 className="edu-degree">{item.degree}</h3>
                    <p className="edu-institution">{item.institution}</p>
                  </div>
                  <span className="edu-period">{item.period}</span>
                </div>

                <p className="edu-field">
                  <strong>Specialization:</strong> {item.field}
                </p>

                <ul className="edu-highlights">
                  {item.highlights.map((point, pIdx) => (
                    <li key={pIdx}>{point}</li>
                  ))}
                </ul>
              </article>
            </div>
          ))}
        </div>
      </section>

      {/* NCC Leadership */}
      <section className="about-card" id="ncc-leadership">
        <div className="card-badge">Leadership &amp; Service</div>
        <h2>National Cadet Corps (NCC) — Leadership &amp; Achievements</h2>

        <div className="ncc-header-block">
          <div className="ncc-role-badge">SUO • Senior Under Officer</div>
          <p className="ncc-unit-info">
            <strong>1(A) EME COY NCC</strong> &nbsp;|&nbsp; Kakinada Group &nbsp;|&nbsp; Andhra Pradesh Directorate
          </p>
        </div>

        <ul className="highlights-list">
          <li>
            Appointed as <strong>Senior Under Officer (SUO)</strong>, the highest cadet rank in the unit, commanding cadet contingents, leading ceremonial parades, and maintaining battalion drill discipline.
          </li>
          <li>
            Awarded the prestigious <strong>NCC 'C' Certificate</strong>, validating competency in military drill, weapon handling, map reading, field craft, and defense organization.
          </li>
          <li>
            Represented the directorate at <strong>National Integration Camps (NIC)</strong> alongside Annual Training Camps (ATC), collaborating with cadet delegations across India.
          </li>
          <li>
            Spearheaded youth development, disaster management drills, and community welfare drives, cultivating decisive leadership and high-pressure operational execution.
          </li>
        </ul>
      </section>

      {/* Awards, Languages & Interests */}
      <div className="about-triple-grid">
        <section className="about-card" id="awards">
          <div className="card-badge">Honors</div>
          <h2>Awards &amp; Accreditations</h2>
          <ul className="awards-list">
            <li>🏅 <strong>NCC 'C' Certificate</strong> — Senior Under Officer (SUO), 1(A) EME Coy NCC</li>
            <li>🏆 <strong>Infosys Exceptional Delivery Award (2023)</strong> — Best Performance</li>
            <li>📜 <strong>Nokia MI CNS LNI Certification</strong> — Cloud-Native Network Integration</li>
          </ul>
        </section>

        <section className="about-card" id="interests">
          <div className="card-badge">Beyond the Code</div>
          <h2>Interests &amp; Hobbies</h2>
          <ul className="language-pills">
            <li>🍳 Cooking</li>
            <li>🏏 Cricket</li>
            <li>🏋️ Strength Training</li>
            <li>📈 Continuous Learning</li>
          </ul>
        </section>

        <section className="about-card" id="languages">
          <div className="card-badge">Communication</div>
          <h2>Languages</h2>
          <ul className="language-pills">
            <li>English</li>
            <li>Telugu</li>
            <li>Hindi</li>
          </ul>
        </section>

        
      </div>
    </main>
  );
};

export default AboutMe;