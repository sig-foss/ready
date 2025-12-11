import { Policy } from './types';

export const mockPolicies: Policy[] = [
  {
    id: "gcf-policy-001",
    title: "Adaptation Portfolio and Approach of the GCF",
    category: "research",
    subcategory: "Adaptation Programming",
    publishDate: "2023-06-15",
    lastUpdated: "2023-08-22",
    synopsis: "This policy outlines the GCF's strategic approach to adaptation financing, establishing a comprehensive framework for identifying, prioritizing, and funding adaptation projects in developing countries. The policy emphasizes climate-resilient development and ecosystem-based adaptation approaches.",
    commentary: "The adaptation portfolio represents a fundamental shift in how the GCF approaches climate adaptation, moving from project-by-project funding to a more strategic, programmatic approach that aligns with national adaptation plans and priorities.",
    fullContent: "The Green Climate Fund's Adaptation Portfolio and Approach policy establishes a comprehensive framework for adaptation financing. This policy builds on the Fund's experience in funding adaptation projects and incorporates lessons learned from early implementation. The approach emphasizes climate-resilient development pathways, ecosystem-based adaptation, and the integration of adaptation measures into broader development planning. Key elements include the establishment of adaptation priorities, simplified approval procedures for adaptation projects, and enhanced support for national adaptation planning processes. The policy also recognizes the particular vulnerabilities of Least Developed Countries and Small Island Developing States, providing for enhanced access and streamlined procedures for these countries.",
    downloads: [
      {
        id: "download-001",
        title: "Complete Policy Document",
        format: "PDF",
        size: "2.4 MB",
        url: "/mock-docs/gcf-adaptation-portfolio.pdf"
      },
      {
        id: "download-002",
        title: "Policy Summary",
        format: "DOC",
        size: "156 KB",
        url: "/mock-docs/gcf-adaptation-portfolio-summary.doc"
      }
    ],
    relatedPolicies: ["gcf-policy-002", "gcf-policy-005"],
    tags: ["adaptation", "portfolio", "strategy", "climate finance"],
    language: "en"
  },
  {
    id: "gcf-policy-002",
    title: "Environmental and Social Safeguards Framework",
    category: "environmental",
    subcategory: "Safeguards",
    publishDate: "2023-04-10",
    lastUpdated: "2023-07-18",
    synopsis: "This framework establishes the GCF's approach to managing environmental and social risks and impacts in funded projects, ensuring alignment with international best practices and national requirements.",
    commentary: "The safeguards framework represents the GCF's commitment to environmental and social responsibility, providing a systematic approach to identifying, assessing, and managing risks throughout the project lifecycle.",
    downloads: [
      {
        id: "download-003",
        title: "ESF Framework Document",
        format: "PDF",
        size: "3.1 MB",
        url: "/mock-docs/gcf-esf-framework.pdf"
      }
    ],
    relatedPolicies: ["gcf-policy-001", "gcf-policy-008"],
    tags: ["safeguards", "environmental", "social", "risk management"],
    language: "en"
  },
  {
    id: "gcf-policy-003",
    title: "Simplified Approval Process (SAP) for Small-Scale Projects",
    category: "operational",
    subcategory: "Project Approval",
    publishDate: "2023-02-28",
    lastUpdated: "2023-09-05",
    synopsis: "The SAP provides an accelerated approval pathway for small-scale adaptation and mitigation projects up to $10 million, reducing transaction costs and enabling faster access to climate finance.",
    commentary: "This innovative approach addresses the long-standing challenge of high transaction costs for small-scale climate projects, making GCF financing more accessible to smaller project developers and community-based organizations.",
    downloads: [
      {
        id: "download-004",
        title: "SAP Guidelines",
        format: "PDF",
        size: "1.8 MB",
        url: "/mock-docs/gcf-sap-guidelines.pdf"
      },
      {
        id: "download-005",
        title: "SAP Application Form",
        format: "DOC",
        size: "245 KB",
        url: "/mock-docs/gcf-sap-application.doc"
      }
    ],
    relatedPolicies: ["gcf-policy-007", "gcf-policy-012"],
    tags: ["SAP", "small-scale", "approval", "accelerated"],
    language: "en"
  },
  {
    id: "gcf-policy-004",
    title: "Gender Equality and Social Inclusion Policy",
    category: "programming",
    subcategory: "Cross-cutting Issues",
    publishDate: "2023-05-20",
    lastUpdated: "2023-08-15",
    synopsis: "This policy establishes the GCF's commitment to gender equality and social inclusion in all aspects of its operations, from project design to implementation and monitoring.",
    commentary: "The policy recognizes that climate change impacts are not gender-neutral and that effective climate action must address gender inequalities and promote social inclusion to achieve transformative change.",
    downloads: [
      {
        id: "download-006",
        title: "GESI Policy Document",
        format: "PDF",
        size: "2.1 MB",
        url: "/mock-docs/gcf-gesi-policy.pdf"
      }
    ],
    relatedPolicies: ["gcf-policy-002", "gcf-policy-009"],
    tags: ["gender", "social inclusion", "equality", "cross-cutting"],
    language: "en"
  },
  {
    id: "gcf-policy-005",
    title: "Results Management Framework",
    category: "operational",
    subcategory: "Monitoring & Evaluation",
    publishDate: "2023-03-15",
    lastUpdated: "2023-06-30",
    synopsis: "This framework establishes the GCF's approach to results management, including the logical framework, performance indicators, and reporting requirements for funded projects.",
    commentary: "The results management framework ensures that GCF-funded projects achieve measurable impacts and contribute to the Fund's overall strategic objectives, including the Paris Agreement and Sustainable Development Goals.",
    downloads: [
      {
        id: "download-007",
        title: "Results Management Framework",
        format: "PDF",
        size: "2.8 MB",
        url: "/mock-docs/gcf-results-framework.pdf"
      },
      {
        id: "download-008",
        title: "Performance Indicators Guide",
        format: "XLS",
        size: "89 KB",
        url: "/mock-docs/gcf-performance-indicators.xls"
      }
    ],
    relatedPolicies: ["gcf-policy-001", "gcf-policy-011"],
    tags: ["results", "M&E", "indicators", "reporting"],
    language: "en"
  },
  {
    id: "gcf-policy-006",
    title: "Private Sector Facility Strategy",
    category: "financial",
    subcategory: "Private Sector",
    publishDate: "2023-07-10",
    lastUpdated: "2023-10-01",
    synopsis: "This strategy outlines the GCF's approach to mobilizing private sector investment for climate action, including risk mitigation instruments and blended finance approaches.",
    commentary: "The private sector facility represents a key pillar of the GCF's resource mobilization strategy, aiming to leverage public finance to catalyze much larger flows of private investment towards climate-compatible development.",
    downloads: [
      {
        id: "download-009",
        title: "Private Sector Strategy",
        format: "PDF",
        size: "3.5 MB",
        url: "/mock-docs/gcf-private-sector-strategy.pdf"
      }
    ],
    relatedPolicies: ["gcf-policy-010", "gcf-policy-015"],
    tags: ["private sector", "investment", "blended finance", "risk mitigation"],
    language: "en"
  },
  {
    id: "gcf-policy-007",
    title: "Accreditation Master Standards",
    category: "operational",
    subcategory: "Accreditation",
    publishDate: "2023-01-25",
    lastUpdated: "2023-08-20",
    synopsis: "These standards establish the requirements for entities seeking accreditation to the GCF, including fiduciary standards, environmental and social safeguards, and gender policies.",
    commentary: "The accreditation master standards ensure that GCF's accredited entities have the capacity and systems to manage climate finance projects effectively and responsibly.",
    downloads: [
      {
        id: "download-010",
        title: "Accreditation Standards",
        format: "PDF",
        size: "4.2 MB",
        url: "/mock-docs/gcf-accreditation-standards.pdf"
      },
      {
        id: "download-011",
        title: "Accreditation Checklist",
        format: "XLS",
        size: "125 KB",
        url: "/mock-docs/gcf-accreditation-checklist.xls"
      }
    ],
    relatedPolicies: ["gcf-policy-003", "gcf-policy-014"],
    tags: ["accreditation", "standards", "fiduciary", "capacity building"],
    language: "en"
  },
  {
    id: "gcf-policy-008",
    title: "Indigenous Peoples Policy",
    category: "programming",
    subcategory: "Cross-cutting Issues",
    publishDate: "2023-06-05",
    lastUpdated: "2023-09-12",
    synopsis: "This policy ensures that GCF-funded projects respect the rights, knowledge, and practices of indigenous peoples and promote their meaningful participation in climate action.",
    commentary: "The policy recognizes the vital role of indigenous peoples in climate action and the importance of their traditional knowledge and practices in adaptation and mitigation efforts.",
    downloads: [
      {
        id: "download-012",
        title: "Indigenous Peoples Policy",
        format: "PDF",
        size: "2.6 MB",
        url: "/mock-docs/gcf-indigenous-policy.pdf"
      }
    ],
    relatedPolicies: ["gcf-policy-002", "gcf-policy-004"],
    tags: ["indigenous peoples", "traditional knowledge", "participation", "rights"],
    language: "en"
  },
  {
    id: "gcf-policy-009",
    title: "Climate Information and Early Warning Systems",
    category: "research",
    subcategory: "Climate Services",
    publishDate: "2023-04-18",
    lastUpdated: "2023-07-25",
    synopsis: "This policy framework guides GCF investments in climate information and early warning systems, essential for effective adaptation planning and disaster risk reduction.",
    commentary: "Access to reliable climate information and early warnings is critical for climate-resilient development, particularly in vulnerable communities and sectors.",
    downloads: [
      {
        id: "download-013",
        title: "Climate Information Framework",
        format: "PDF",
        size: "2.9 MB",
        url: "/mock-docs/gcf-climate-information.pdf"
      }
    ],
    relatedPolicies: ["gcf-policy-001", "gcf-policy-016"],
    tags: ["climate information", "early warning", "disaster risk", "adaptation"],
    language: "en"
  },
  {
    id: "gcf-policy-010",
    title: "Financial Risk Management Framework",
    category: "financial",
    subcategory: "Risk Management",
    publishDate: "2023-02-10",
    lastUpdated: "2023-08-08",
    synopsis: "This framework establishes the GCF's approach to managing financial risks in its portfolio, including credit risk, market risk, and operational risk.",
    commentary: "Effective financial risk management is essential for maintaining the Fund's financial integrity and ensuring the sustainable delivery of climate finance to developing countries.",
    downloads: [
      {
        id: "download-014",
        title: "Financial Risk Framework",
        format: "PDF",
        size: "3.3 MB",
        url: "/mock-docs/gcf-financial-risk.pdf"
      },
      {
        id: "download-015",
        title: "Risk Assessment Tools",
        format: "XLS",
        size: "198 KB",
        url: "/mock-docs/gcf-risk-tools.xls"
      }
    ],
    relatedPolicies: ["gcf-policy-006", "gcf-policy-013"],
    tags: ["financial risk", "portfolio management", "credit risk", "sustainability"],
    language: "en"
  },
  {
    id: "gcf-policy-011",
    title: "Knowledge Management Strategy",
    category: "operational",
    subcategory: "Knowledge Management",
    publishDate: "2023-05-15",
    lastUpdated: "2023-09-20",
    synopsis: "This strategy outlines the GCF's approach to capturing, sharing, and leveraging knowledge from its operations to support learning and continuous improvement.",
    commentary: "Effective knowledge management is critical for scaling up climate action and ensuring that lessons learned are shared across the GCF portfolio and with the wider climate finance community.",
    downloads: [
      {
        id: "download-016",
        title: "Knowledge Management Strategy",
        format: "PDF",
        size: "2.2 MB",
        url: "/mock-docs/gcf-knowledge-strategy.pdf"
      }
    ],
    relatedPolicies: ["gcf-policy-005", "gcf-policy-017"],
    tags: ["knowledge management", "learning", "best practices", "scaling"],
    language: "en"
  },
  {
    id: "gcf-policy-012",
    title: "Readiness and Preparatory Support Programme",
    category: "programming",
    subcategory: "Capacity Building",
    publishDate: "2023-03-28",
    lastUpdated: "2023-07-12",
    synopsis: "This programme provides support to developing countries to enhance their capacity to engage with the GCF and develop high-quality project proposals.",
    commentary: "The readiness programme is essential for ensuring that developing countries, particularly the most vulnerable, can effectively access and utilize GCF financing.",
    downloads: [
      {
        id: "download-017",
        title: "Readiness Programme Guide",
        format: "PDF",
        size: "2.7 MB",
        url: "/mock-docs/gcf-readiness-guide.pdf"
      }
    ],
    relatedPolicies: ["gcf-policy-003", "gcf-policy-018"],
    tags: ["readiness", "capacity building", "country programming", "access"],
    language: "en"
  },
  {
    id: "gcf-policy-013",
    title: "Investment Criteria and Eligibility",
    category: "financial",
    subcategory: "Investment Framework",
    publishDate: "2023-01-15",
    lastUpdated: "2023-06-25",
    synopsis: "This policy establishes the criteria and eligibility requirements for GCF investments, ensuring alignment with the Fund's strategic objectives and the Paris Agreement.",
    commentary: "Clear investment criteria and eligibility requirements are essential for maintaining focus on the Fund's priorities and ensuring the quality and impact of funded projects.",
    downloads: [
      {
        id: "download-018",
        title: "Investment Criteria Policy",
        format: "PDF",
        size: "2.4 MB",
        url: "/mock-docs/gcf-investment-criteria.pdf"
      }
    ],
    relatedPolicies: ["gcf-policy-010", "gcf-policy-019"],
    tags: ["investment criteria", "eligibility", "Paris Agreement", "strategic objectives"],
    language: "en"
  },
  {
    id: "gcf-policy-014",
    title: "Stakeholder Engagement and Participation",
    category: "operational",
    subcategory: "Stakeholder Management",
    publishDate: "2023-04-25",
    lastUpdated: "2023-08-18",
    synopsis: "This policy outlines the GCF's approach to stakeholder engagement, ensuring meaningful participation of all relevant stakeholders in project design and implementation.",
    commentary: "Effective stakeholder engagement is essential for project success, sustainability, and ensuring that climate actions are responsive to local needs and priorities.",
    downloads: [
      {
        id: "download-019",
        title: "Stakeholder Engagement Policy",
        format: "PDF",
        size: "2.1 MB",
        url: "/mock-docs/gcf-stakeholder-policy.pdf"
      }
    ],
    relatedPolicies: ["gcf-policy-007", "gcf-policy-008"],
    tags: ["stakeholder engagement", "participation", "consultation", "sustainability"],
    language: "en"
  },
  {
    id: "gcf-policy-015",
    title: "Mitigation Impact Assessment Framework",
    category: "research",
    subcategory: "Impact Assessment",
    publishDate: "2023-06-30",
    lastUpdated: "2023-09-28",
    synopsis: "This framework provides methodologies and tools for assessing the mitigation impact of GCF-funded projects, including GHG emissions reductions and removals.",
    commentary: "Robust impact assessment is critical for demonstrating the effectiveness of GCF investments and contributing to global mitigation efforts under the Paris Agreement.",
    downloads: [
      {
        id: "download-020",
        title: "Mitigation Impact Framework",
        format: "PDF",
        size: "3.6 MB",
        url: "/mock-docs/gcf-mitigation-impact.pdf"
      },
      {
        id: "download-021",
        title: "GHG Accounting Tools",
        format: "XLS",
        size: "267 KB",
        url: "/mock-docs/gcf-ghg-tools.xls"
      }
    ],
    relatedPolicies: ["gcf-policy-006", "gcf-policy-020"],
    tags: ["mitigation", "impact assessment", "GHG accounting", "measurement"],
    language: "en"
  },
  {
    id: "gcf-policy-016",
    title: "Technology Transfer and Innovation",
    category: "programming",
    subcategory: "Technology",
    publishDate: "2023-05-08",
    lastUpdated: "2023-08-30",
    synopsis: "This policy promotes the transfer and deployment of climate technologies through GCF-funded projects, supporting innovation and technology development in developing countries.",
    commentary: "Technology transfer is essential for scaling up climate action and enabling developing countries to leapfrog to low-carbon, climate-resilient development pathways.",
    downloads: [
      {
        id: "download-022",
        title: "Technology Transfer Policy",
        format: "PDF",
        size: "2.8 MB",
        url: "/mock-docs/gcf-technology-transfer.pdf"
      }
    ],
    relatedPolicies: ["gcf-policy-009", "gcf-policy-011"],
    tags: ["technology transfer", "innovation", "deployment", "development"],
    language: "en"
  },
  {
    id: "gcf-policy-017",
    title: "Transparency and Access to Information",
    category: "operational",
    subcategory: "Transparency",
    publishDate: "2023-02-20",
    lastUpdated: "2023-07-08",
    synopsis: "This policy establishes the GCF's commitment to transparency and public access to information about its operations, projects, and decision-making processes.",
    commentary: "Transparency is fundamental to accountability and public trust, enabling stakeholders to understand and engage with the GCF's work.",
    downloads: [
      {
        id: "download-023",
        title: "Transparency Policy",
        format: "PDF",
        size: "2.3 MB",
        url: "/mock-docs/gcf-transparency.pdf"
      }
    ],
    relatedPolicies: ["gcf-policy-011", "gcf-policy-014"],
    tags: ["transparency", "access to information", "accountability", "public engagement"],
    language: "en"
  },
  {
    id: "gcf-policy-018",
    title: "Country Programming Approach",
    category: "programming",
    subcategory: "Country Engagement",
    publishDate: "2023-03-10",
    lastUpdated: "2023-06-15",
    synopsis: "This approach guides the GCF's engagement with countries, supporting the development of country-driven programs and strategies that align with national priorities.",
    commentary: "Country-driven programming ensures that GCF investments are aligned with national climate priorities and development strategies, enhancing ownership and impact.",
    downloads: [
      {
        id: "download-024",
        title: "Country Programming Guide",
        format: "PDF",
        size: "3.1 MB",
        url: "/mock-docs/gcf-country-programming.pdf"
      }
    ],
    relatedPolicies: ["gcf-policy-012", "gcf-policy-013"],
    tags: ["country programming", "national priorities", "ownership", "alignment"],
    language: "en"
  },
  {
    id: "gcf-policy-019",
    title: "Project Cycle Management",
    category: "operational",
    subcategory: "Project Management",
    publishDate: "2023-04-05",
    lastUpdated: "2023-07-22",
    synopsis: "This framework outlines the GCF's project cycle, from concept development to implementation and closure, ensuring efficient and effective project management.",
    commentary: "Clear project cycle management processes are essential for delivering quality projects and achieving the intended climate and development outcomes.",
    downloads: [
      {
        id: "download-025",
        title: "Project Cycle Framework",
        format: "PDF",
        size: "2.6 MB",
        url: "/mock-docs/gcf-project-cycle.pdf"
      }
    ],
    relatedPolicies: ["gcf-policy-013", "gcf-policy-019"],
    tags: ["project cycle", "project management", "implementation", "effectiveness"],
    language: "en"
  },
  {
    id: "gcf-policy-020",
    title: "Climate Resilience and Adaptation Metrics",
    category: "research",
    subcategory: "Metrics and Indicators",
    publishDate: "2023-07-22",
    lastUpdated: "2023-10-15",
    synopsis: "This framework provides standardized metrics and indicators for measuring climate resilience and adaptation outcomes in GCF-funded projects.",
    commentary: "Standardized metrics are essential for consistently measuring adaptation results and contributing to global understanding of effective adaptation approaches.",
    downloads: [
      {
        id: "download-026",
        title: "Adaptation Metrics Framework",
        format: "PDF",
        size: "3.8 MB",
        url: "/mock-docs/gcf-adaptation-metrics.pdf"
      },
      {
        id: "download-027",
        title: "Resilience Indicators",
        format: "XLS",
        size: "312 KB",
        url: "/mock-docs/gcf-resilience-indicators.xls"
      }
    ],
    relatedPolicies: ["gcf-policy-015", "gcf-policy-001"],
    tags: ["adaptation metrics", "resilience", "indicators", "measurement"],
    language: "en"
  }
];

export const getCategoryColor = (category: string): string => {
  const colors = {
    research: 'bg-blue-100 text-blue-800 border-blue-200',
    programming: 'bg-green-100 text-green-800 border-green-200',
    operational: 'bg-orange-100 text-orange-800 border-orange-200',
    financial: 'bg-purple-100 text-purple-800 border-purple-200',
    environmental: 'bg-emerald-100 text-emerald-800 border-emerald-200'
  };
  return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800 border-gray-200';
};

export const getLanguageBadge = (language: string): string => {
  const badges = {
    en: 'bg-slate-100 text-slate-700',
    ar: 'bg-indigo-100 text-indigo-700',
    ti: 'bg-amber-100 text-amber-700'
  };
  return badges[language as keyof typeof badges] || 'bg-slate-100 text-slate-700';
};