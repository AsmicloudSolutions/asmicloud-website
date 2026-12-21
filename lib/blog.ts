export type Post = { slug: string; title: string; description: string; date: string; minutes: number; tags: string[]; series?: string };

export const POSTS: Post[] = [
  { slug: "aws-networking-hotel-analogy-organizations-accounts-vpc", date: "2025-01-03", minutes: 9, series: "AWS networking, explained with a hotel chain",
    title: "AWS Networking Explained with a Hotel Chain: Organizations, Accounts, VPCs and Subnets",
    description: "Map AWS Organizations, accounts, VPCs, subnets and route tables onto a hotel chain with cities, buildings, floors and lifts.",
    tags: ["AWS", "Networking", "VPC", "Landing zone"] },
  { slug: "aws-private-subnets-nat-gateway-lambda-route53-s3-hotel", date: "2025-05-08", minutes: 10, series: "AWS networking, explained with a hotel chain",
    title: "Private Floors for VIP Guests: NAT Gateway, Lambda, Route 53 and S3 in a VPC",
    description: "How private subnets, NAT gateways, VPC endpoints, Lambda, Route 53 and S3 fit together, explained with a hotel's privileged floors.",
    tags: ["AWS", "NAT gateway", "Lambda", "Route 53", "S3"] },
  { slug: "gke-monitoring-google-cloud-observability", date: "2025-10-25", minutes: 9,
    title: "Monitoring GKE with the Google Cloud Observability Stack",
    description: "A practical architecture for GKE monitoring: managed Prometheus, Cloud Monitoring, Cloud Logging, alert policies, SLOs and uptime checks.",
    tags: ["Google Cloud", "GKE", "Observability", "SRE"] },
  { slug: "secure-access-to-private-kubernetes-clusters", date: "2026-02-13", minutes: 9,
    title: "How to Securely Access Kubernetes Clusters in Private Subnets",
    description: "Four patterns for reaching private GKE and EKS clusters without public endpoints: identity-aware tunnels, managed gateways, private networks and GitOps.",
    tags: ["Kubernetes", "Security", "GKE", "EKS"] },
  { slug: "why-ai-agents-need-identity", date: "2026-07-16", minutes: 10,
    title: "Why AI Agents Need Identity: Permissions, Delegation and an Audit Trail",
    description: "Why every AI agent needs its own identity, and how assumed identities, token exchange and audit logs let you track what each agent can do and did.",
    tags: ["AI agents", "Security", "IAM", "Governance"] },
];

/** Newest first. */
POSTS.sort((a, b) => b.date.localeCompare(a.date));
