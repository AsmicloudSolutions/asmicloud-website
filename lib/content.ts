export type Capability = { id: string; title: string; summary: string; items: string[] };

export const CAPABILITIES: Capability[] = [
  { id: "multi-cloud", title: "AWS and Multi-Cloud Architecture", summary: "Well-architected foundations on AWS and Google Cloud.",
    items: ["AWS cloud architecture", "Google Cloud architecture", "Cloud migration and modernization", "Infrastructure as Code", "Cloud networking, IAM and service accounts", "GCP project and resource management", "Infrastructure automation", "Cloud cost optimization", "High availability and disaster recovery"] },
  { id: "platform-engineering", title: "Platform Engineering", summary: "Kubernetes-based platforms that make developers faster.",
    items: ["Kubernetes platform architecture", "AWS EKS and managed Kubernetes", "Cloud-native infrastructure", "Internal Developer Platforms", "GitOps implementation", "Infrastructure provisioning automation", "GPU node provisioning and scheduling", "Workload scheduling and autoscaling", "Developer experience engineering"] },
  { id: "devops-cicd", title: "DevOps and Secure CI/CD", summary: "Governed, automated delivery from commit to production.",
    items: ["End-to-end CI/CD architecture", "Application build and release automation", "Self-hosted CI/CD runners", "Secure software supply chain", "Git-based development workflows", "Environment promotion strategies", "Artifact management", "Container image scanning", "Infrastructure security validation", "Deployment governance", "Automated release management"] },
  { id: "mlops", title: "MLOps and AI Platform Engineering", summary: "From experimentation to production-ready AI infrastructure.",
    items: ["Enterprise MLOps architecture", "MLflow and Kubeflow implementation", "ML lifecycle automation", "Model registry and experiment tracking", "Model deployment and serving", "GPU infrastructure", "ML observability", "AI workload automation"] },
  { id: "sre", title: "Site Reliability Engineering", summary: "Measurable reliability through observability and automation.",
    items: ["SRE maturity assessments", "Observability implementation", "SLI/SLO design", "Incident management", "Root Cause Analysis", "Reliability automation", "Infrastructure monitoring", "Performance optimization", "Operational excellence"] },
  { id: "security", title: "Cloud Security and SecOps", summary: "Security built into the engineering lifecycle.",
    items: ["Cloud security posture assessment", "Infrastructure security scanning", "Cloud account security monitoring", "Vulnerability management", "Container image scanning", "Infrastructure security automation", "IAM governance", "Security monitoring and alerting", "Secure CI/CD implementation", "DevSecOps integration"] },
];

export const HIGHLIGHTS = [
  { title: "Multi-Cloud Architecture", text: "AWS and Google Cloud." },
  { title: "Platform Engineering", text: "Kubernetes and automation." },
  { title: "MLOps and AI Infrastructure", text: "From experimentation to production." },
  { title: "Secure Delivery and SRE", text: "DevSecOps, observability and reliability." },
];

export const TECH: { category: string; groups: { name: string; items: string[] }[] }[] = [
  { category: "Cloud", groups: [
    { name: "AWS", items: ["EKS", "EC2", "ECS and Fargate", "S3", "EBS and EFS", "IAM", "ECR", "CloudWatch", "VPC", "Route 53", "Elastic Load Balancing", "Auto Scaling", "Lambda", "RDS", "CloudFormation", "Secrets Manager", "KMS", "CloudTrail", "AWS Config", "GuardDuty", "Security Hub", "SNS and SQS", "GPU instances (EC2 P and G families)"] },
    { name: "Google Cloud", items: ["GKE", "Cloud Run", "Cloud Storage", "Persistent Disk and Filestore", "VPC networking", "Cloud Load Balancing", "Cloud DNS", "Cloud NAT and Cloud Router", "Resource Manager (projects, folders, organization policies)", "Service accounts", "Workload Identity Federation", "GPU provisioning on GKE and Compute Engine", "Artifact Registry", "Cloud Monitoring", "Cloud Logging", "Security Command Center", "Cloud IAM", "Secret Manager", "Cloud Composer (where applicable)"] } ] },
  { category: "CI/CD and Automation", groups: [{ name: "Tooling", items: ["GitHub Actions", "Self-hosted runners", "Jenkins", "ArgoCD", "Octopus Deploy", "Cloud Build (where applicable)", "Terraform", "Terragrunt", "Ansible"] }] },
  { category: "Security", groups: [{ name: "Tooling", items: ["Trivy", "Google Cloud Security Command Center", "Aqua Security", "DefectDojo", "Rapid7", "IAM", "Infrastructure-as-Code security"] }] },
  { category: "MLOps and Data Engineering", groups: [{ name: "Tooling", items: ["MLflow", "Kubeflow", "KServe", "Apache Airflow", "DVC", "Databricks", "Jupyter", "GPU infrastructure provisioning"] }] },
  { category: "Observability", groups: [{ name: "Tooling", items: ["Prometheus", "Grafana", "OpenTelemetry", "Loki", "Datadog", "Google Cloud Monitoring", "Google Cloud Logging", "Amazon CloudWatch"] }] },
];

export type CaseStudy = {
  slug: string; num: string; title: string; subtitle: string; tag: string; customer: string;
  card: string; summary: string[]; challenges?: string[]; scope: string[]; contributions?: string[];
  measures?: string[]; headline?: string; tech: string[];
};

export const CASE_STUDIES: CaseStudy[] = [
  { slug: "enterprise-mlops-platform-engineering-curieo", num: "01", tag: "AI / MLOps",
    title: "Enterprise MLOps Platform Engineering", subtitle: "Curieo", customer: "Curieo",
    card: "ML lifecycle automation, Kubernetes infrastructure, model deployment and platform engineering.",
    summary: [
      "Platform engineering for an enterprise MLOps environment, covering ML lifecycle automation, Kubernetes infrastructure and model deployment.",
      "The platform takes models from experiment tracking and a governed model registry through to authenticated inference endpoints, running on elastic GPU capacity and integrated with both AWS and Google Cloud.",
      "It also supports continuous training using Ray, so models can be retrained and re-registered as part of an automated loop.",
    ],
    scope: ["ML lifecycle automation", "Kubernetes infrastructure", "Model deployment and inference serving", "GPU provisioning and GPU sharing", "Scale-in of idle endpoints", "Endpoint authentication", "Model signature management", "Continuous training with Ray", "AWS and Google Cloud integration"],
    tech: ["Kubernetes", "MLflow", "KServe", "Ray Serve", "AWS", "Google Cloud"] },
  { slug: "sre-platform-reliability-manufacturing", num: "02", tag: "SRE / Platform",
    title: "SRE and Platform Reliability", subtitle: "Manufacturing Enterprise", customer: "A manufacturing enterprise (anonymized)",
    card: "Kubernetes, CI/CD, observability, operational automation and reliability engineering.",
    summary: [
      "Site reliability and platform engineering for a manufacturing enterprise, spanning Kubernetes, CI/CD, observability and operational automation.",
      "We enhanced and built on the existing platform to support a 99.8% SLA for critical services, adding monitoring, alerting and synthetic tests that detect a service going down.",
      "Incidents are triaged using runbooks, disaster recovery was put in place for critical services, and we supported the customer through their SOC audit.",
    ],
    scope: ["Enhancing the existing platform", "Kubernetes platform operations", "CI/CD", "Monitoring and dashboards", "Synthetic tests", "Alerting for service-down events", "99.8% SLA for critical services", "Incident triage with runbooks", "Disaster recovery", "SOC audit support", "Operational automation"],
    tech: ["Kubernetes", "Prometheus", "Grafana"] },
  { slug: "secure-application-delivery-google-cloud", num: "03", tag: "GCP / DevSecOps",
    title: "Secure Cloud-Native Application Delivery and Data Pipeline Automation on Google Cloud",
    subtitle: "An End-to-End CI/CD, Cloud Security and Observability Implementation.",
    customer: "An enterprise customer (anonymized)",
    card: "Airflow DAG automation, secured artifact promotion, Trivy, Security Command Center and Cloud Monitoring.",
    headline: "Securing the Complete Software Delivery Lifecycle on Google Cloud.",
    summary: [
      "Designed and implemented a secure, automated application delivery and infrastructure operations framework on Google Cloud. It establishes an end-to-end software delivery lifecycle: source control and automated validation, container builds, security scanning, controlled artifact promotion, deployment and operational monitoring.",
      "In parallel, Apache Airflow DAG deployment workflows automate data pipeline releases, with centralized monitoring and alerting through Google Cloud's observability services.",
      "Security controls were built into the engineering lifecycle to surface infrastructure misconfigurations, cloud account security risks and application and container vulnerabilities. The focus is on secured deployment paths, controlled environment promotion and continuous security validation.",
    ],
    challenges: ["Manual application deployment and promotion between environments", "No standardized CI/CD workflows", "Need for secure software delivery practices", "Visibility gaps in infrastructure and cloud account security", "Application vulnerabilities discovered late in the release lifecycle", "Manual deployment of Apache Airflow DAGs", "Limited visibility into Airflow execution failures", "Need for centralized infrastructure and application monitoring", "Need for consistent security and operational governance"],
    scope: [],
    contributions: ["Designed the end-to-end secure CI/CD architecture", "Implemented application build and deployment workflows", "Established controlled code promotion between development, staging and production", "Integrated Trivy-based security scanning into CI/CD", "Implemented Google Cloud Security Command Center-based cloud security visibility", "Established infrastructure and cloud account security monitoring", "Automated Apache Airflow DAG deployment", "Implemented Google Cloud Monitoring dashboards and alert policies", "Established secure identity and access patterns", "Improved deployment traceability and operational visibility"],
    measures: ["Application deployment lead time", "Percentage of deployments passing security gates", "Vulnerabilities identified before release", "Infrastructure security findings", "Mean time to detect deployment failures", "Airflow DAG deployment time", "DAG execution failure detection time", "Manual deployment effort eliminated", "Production deployment traceability", "Percentage of releases following approved promotion paths"],
    tech: ["GitHub", "Trivy", "Security Command Center", "Artifact Registry", "Cloud Monitoring", "Cloud Logging", "Apache Airflow", "Terraform"] },
];

export const PIPELINE_STEPS: { text: string; gate?: string }[] = [
  { text: "Developer commits application code" },
  { text: "Pull request validation and peer review", gate: "Review gate" },
  { text: "Automated unit tests and code quality checks", gate: "Quality gate" },
  { text: "Infrastructure-as-Code validation", gate: "IaC gate" },
  { text: "Trivy security scanning", gate: "Security gate" },
  { text: "Container image build" },
  { text: "Container image vulnerability assessment", gate: "Security gate" },
  { text: "Artifact publication to a controlled registry" },
  { text: "Immutable artifact promotion to staging" },
  { text: "Automated integration and deployment validation", gate: "Validation gate" },
  { text: "Production approval and release", gate: "Approval gate" },
  { text: "Runtime monitoring and security visibility" },
  { text: "Feedback into engineering workflows" },
];

export const PRINCIPLES = ["Shift-left security", "Least-privilege access", "Immutable artifacts", "Environment isolation", "Protected release branches", "Centralized secrets management", "Policy-based release controls", "Auditable deployment history", "Continuous security monitoring"];

export const LIFECYCLE: { title: string; sub: string; note?: string }[] = [
  { title: "GitHub / Source Code", sub: "Application code · Airflow DAGs · Terraform" },
  { title: "CI/CD Pipeline", sub: "Build · Test · Validate · Package" },
  { title: "Trivy", sub: "Code · Image · IaC scanning", note: "Security gate" },
  { title: "Security Command Center", sub: "Cloud posture · Security findings", note: "Posture visibility" },
  { title: "Artifact Registry", sub: "Immutable, verified application artifacts" },
  { title: "Staging", sub: "Automated validation" },
  { title: "Production", sub: "Approval-controlled release", note: "Approval gate" },
  { title: "Cloud Monitoring and Logging", sub: "Airflow DAG monitoring · Application metrics · Alerting" },
];
