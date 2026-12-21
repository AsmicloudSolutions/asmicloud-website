import { H2, P, UL, Callout, Code, Table } from "@/components/blog/prose";
import { PrivateAccess } from "@/components/blog/diagrams";

export default function Post() {
  return (
    <>
      <P>Putting a Kubernetes cluster in private subnets, with private nodes and a private API endpoint, removes it from the public internet. It also raises a practical question: how do engineers and pipelines reach it? This post compares four patterns and shows when to use each.</P>
      <PrivateAccess />

      <H2>Start with what you are protecting</H2>
      <P>The Kubernetes API server is the control panel for the cluster. Anyone who can reach it and authenticate can create workloads, read secrets and change permissions. A public endpoint exposes that panel to scanning and credential attacks. A private endpoint does not, so reaching it becomes an access design problem, not a firewall rule.</P>

      <H2>Pattern 1: identity-aware tunnel and a jump host</H2>
      <P>A small instance in the VPC, with no public IP and no open SSH port, forwards traffic to the API server. Engineers connect through a tunnel that checks their cloud identity first.</P>
      <UL items={[
        <><strong>AWS:</strong> Systems Manager Session Manager port forwarding to the EKS private endpoint.</>,
        <><strong>Google Cloud:</strong> Identity-Aware Proxy TCP forwarding to a bastion VM that proxies to the GKE control plane.</>,
      ]} />
      <Code title="AWS: forward a local port to a private EKS endpoint through SSM" code={`aws ssm start-session \\
  --target i-0abc123example \\
  --document-name AWS-StartPortForwardingSessionToRemoteHost \\
  --parameters '{"host":["EKS_PRIVATE_ENDPOINT_HOST"],"portNumber":["443"],"localPortNumber":["8443"]}'

# In a second terminal: set tls-server-name in kubeconfig to the
# real endpoint host name so the certificate still validates.
kubectl --server https://localhost:8443 get nodes`} />
      <Code title="Google Cloud: IAP tunnel to a bastion that proxies to the API server" code={`gcloud compute start-iap-tunnel BASTION_NAME 3128 \\
  --local-host-port=localhost:3128 --zone ZONE

HTTPS_PROXY=localhost:3128 kubectl get nodes`} />
      <P>Pros: no inbound ports, access tied to cloud IAM, session logs in CloudTrail or Cloud Audit Logs. Cons: you still run and patch a jump host.</P>

      <H2>Pattern 2: managed gateway</H2>
      <P>Let the cloud provider broker the connection, with no network path from the engineer to the VPC at all.</P>
      <UL items={[
        <><strong>GKE:</strong> Connect gateway, through fleet membership, lets users run kubectl through Google's API with IAM controlling who can connect. Newer GKE versions also offer a DNS-based endpoint for the control plane, protected by IAM and VPC Service Controls where available.</>,
        <><strong>EKS:</strong> use the cluster's private endpoint through a managed connection such as the tunnel above, or a Kubernetes access tool that authenticates with your identity provider.</>,
      ]} />
      <Code title="Google Cloud: get kubectl credentials through the Connect gateway" code={`gcloud container fleet memberships get-credentials MEMBERSHIP_NAME \\
  --project PROJECT_ID
kubectl get nodes`} />
      <P>Pros: nothing to host, central IAM control. Cons: availability depends on the provider feature, and its feature set differs between clouds.</P>

      <H2>Pattern 3: private network connectivity</H2>
      <P>Extend your corporate network into the VPC with a VPN, AWS Direct Connect or Cloud Interconnect. Engineers on the corporate network or a company VPN reach the private endpoint directly. You can restrict the API server to specific source ranges, with master authorized networks on GKE, or public access CIDRs and security groups on EKS.</P>
      <P>Pros: simple for people already on the network. Cons: network-level trust is broad, so it needs strong identity on top (see below), and laptops on the VPN become part of your attack surface.</P>

      <H2>Pattern 4: no human access, deploy by pull</H2>
      <P>The safest path is the one nobody uses for routine work. Run a GitOps controller such as Argo CD inside the cluster. It pulls the desired state from a reviewed Git repository, so deployments need no inbound connection and no stored cluster credentials in CI. If you prefer push-based CI/CD, use a self-hosted runner inside the VPC that reaches the private endpoint.</P>
      <UL items={[
        "Change flows through pull requests and approvals.",
        "The cluster makes only outbound connections.",
        "kubectl access is reserved for investigation and break-glass use.",
      ]} />

      <H2>Whatever you choose, fix identity</H2>
      <Table head={["Control", "How"]} rows={[
        ["No shared kubeconfig or long-lived tokens", "Sign in with your identity provider and get short-lived credentials."],
        ["Least privilege", "Map cloud IAM groups to Kubernetes roles. Give developers read access by default, and namespaced write access where needed."],
        ["EKS access mapping", "Use EKS access entries to map IAM principals to Kubernetes permissions."],
        ["GKE access mapping", "Grant IAM roles on the cluster and bind Kubernetes RBAC to Google groups."],
        ["Audit", "Turn on EKS control plane logs and Google Cloud Audit Logs, and send them to your monitoring."],
        ["Break glass", "A separate, alarmed, time-limited admin path for emergencies."],
      ]} />

      <H2>Choosing a pattern</H2>
      <Table head={["Situation", "Use"]} rows={[
        ["Deployments and routine changes", "Pattern 4: GitOps pull or an in-VPC runner."],
        ["Engineers on laptops, no corporate network", "Pattern 1 or 2: tunnel or managed gateway."],
        ["Large office or hybrid estate already connected", "Pattern 3, plus strong identity and authorised networks."],
        ["Strict regulatory environment", "Patterns 2 and 4, with audit logs and break-glass only."],
      ]} />
      <Callout title="Also keep in mind">
        <P>A private control plane is one layer. Add private nodes, network policies, workload identity instead of node credentials, and image scanning in your pipeline. Check the exact flags and features for your cluster version in the provider's documentation before applying any of the commands above.</P>
      </Callout>
    </>
  );
}
