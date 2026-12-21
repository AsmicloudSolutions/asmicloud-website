import { Arrow, Box, Diagram, Note, Zone } from "./svg";

/* 1. Organization -> OU -> Account (city) -> VPC (hotel) -> Subnets (floors) */
export function HotelHierarchy() {
  return (
    <Diagram id="hier" w={900} h={470} title="AWS hierarchy as a hotel chain"
      desc="An AWS Organization is the hotel chain headquarters. Organizational units are regional divisions. Each AWS account is a city. Inside the Mumbai account, a VPC is the hotel and subnets are its floors."
      caption="The same pattern repeats in every city account. Rules set at the top (SCPs) apply to every city below it.">
      <Box x={300} y={10} w={300} h={60} title="AWS Organization" sub={["Hotel chain headquarters", "SCPs = chain-wide house rules"]} tone="navy" />
      <Arrow d="M450 70 V90 H255 V110" />
      <Arrow d="M450 70 V90 H675 V110" />
      <Box x={135} y={110} w={240} h={56} title="OU: Asia division" sub={["A group of city accounts"]} />
      <Box x={555} y={110} w={240} h={56} title="OU: Europe division" sub={["A group of city accounts"]} />
      <Arrow d="M255 166 V188 H135 V210" />
      <Arrow d="M255 166 V188 H345 V210" />
      <Arrow d="M675 166 V188 H585 V210" />
      <Arrow d="M675 166 V188 H765 V210" />
      <Box x={45} y={210} w={180} h={60} title="Account: Mumbai" sub={["A city: own budget, own staff"]} />
      <Box x={255} y={210} w={180} h={60} title="Account: Bengaluru" sub={["A city"]} />
      <Box x={495} y={210} w={180} h={60} title="Account: London" sub={["A city"]} />
      <Box x={675} y={210} w={180} h={60} title="Account: Paris" sub={["A city"]} />
      <Arrow d="M135 270 V310" />
      <Box x={25} y={310} w={220} h={64} title="Hotel = VPC" sub={["10.10.0.0/16", "The building and its numbering plan"]} />
      <Arrow d="M135 374 V410" />
      <Box x={25} y={410} w={220} h={52} title="Floors = Subnets" sub={["Each floor sits in one tower (AZ)"]} />
      <Note x={310} y={340} lines={["Zoomed in on the Mumbai account.", "Every city account follows the same pattern,", "so a new city is a copy of a proven design."]} bold />
    </Diagram>
  );
}

/* 2. One hotel cross-section: towers (AZs), floors (subnets), lifts, entrance, NAT */
export function HotelCrossSection() {
  return (
    <Diagram id="xsec" w={900} h={620} title="Cross-section of one hotel (a VPC)"
      desc="A VPC with two towers, each in a different availability zone. Each tower has a public floor with a NAT gateway, a private floor for staff and application servers, and a privileged floor for databases with no internet route. The internet gateway is the main entrance."
      caption="Lifts are route tables: they decide where a floor can send traffic. Key cards (security groups) decide who may actually step out on a floor.">
      <Box x={10} y={250} w={110} h={90} title="The street" sub={["Public Internet"]} tone="navy" />
      <Box x={150} y={260} w={100} h={60} title="Main entrance" sub={["Internet gateway"]} tone="navy" ts={12} />
      <Arrow d="M120 290 H150" both />
      <Zone x={280} y={30} w={610} h={580} title="Hotel = VPC 10.10.0.0/16" lines={["Mumbai account (the city)"]} dashed />
      <Zone x={300} y={80} w={280} h={510} title="Tower A = AZ ap-south-1a" />
      <Zone x={600} y={80} w={270} h={510} title="Tower B = AZ ap-south-1b" />

      <Zone x={315} y={110} w={250} h={130} title="Public floor" lines={["10.10.0.0/24 · lobby, restaurant", "Route: 0.0.0.0/0 → internet gateway"]} tone="light" />
      <Box x={330} y={190} w={220} h={40} title="NAT Gateway" sub={["the concierge: outbound only"]} tone="navy" ts={13} />
      <Zone x={315} y={270} w={250} h={125} title="Private floor · staff areas" lines={["10.10.10.0/24 · app servers", "Route: 0.0.0.0/0 → NAT gateway", "Guests cannot walk in from the street"]} tone="light" />
      <Zone x={315} y={425} w={250} h={150} title="Privileged floor · VIP guests" lines={["10.10.20.0/24 · databases", "No route to the internet at all", "Only the app tier's key cards work"]} tone="vip" />

      <Zone x={615} y={110} w={240} h={130} title="Public floor" lines={["10.10.1.0/24 · lobby, restaurant", "Route: 0.0.0.0/0 → internet gateway"]} tone="light" />
      <Box x={630} y={190} w={210} h={40} title="NAT Gateway" sub={["one per tower for resilience"]} tone="navy" ts={13} />
      <Zone x={615} y={270} w={240} h={125} title="Private floor · staff areas" lines={["10.10.11.0/24 · app servers", "Route: 0.0.0.0/0 → NAT gateway"]} tone="light" />
      <Zone x={615} y={425} w={240} h={150} title="Privileged floor · VIP guests" lines={["10.10.21.0/24 · databases", "No route to the internet at all"]} tone="vip" />

      <Arrow d="M250 290 H265 V165 H315" />
      <Arrow d="M200 260 V24 H850 V110" label="inbound guest traffic enters through the public floors" lx={520} ly={20} />
      <Arrow d="M330 208 H275 V300 H250" />
      <Arrow d="M360 270 V230" dashed label="outbound" lx={395} ly={258} />
      <Arrow d="M655 270 V230" dashed label="outbound" lx={690} ly={258} />
      <Arrow d="M470 240 V270" label="lift" lx={488} ly={260} anchor="start" />
      <Arrow d="M470 395 V425" label="lift + key card" lx={488} ly={415} anchor="start" />
      <Arrow d="M740 240 V270" label="lift" lx={758} ly={260} anchor="start" />
      <Arrow d="M740 395 V425" label="lift + key card" lx={758} ly={415} anchor="start" />
    </Diagram>
  );
}

/* 3. Private floors, NAT, Lambda, Route 53 and S3 */
export function HotelServices() {
  return (
    <Diagram id="svc" w={900} h={580} title="NAT gateway, Lambda, Route 53 and S3 in the hotel VPC"
      desc="Guests reach a load balancer in the public subnet through the internet gateway. App servers and Lambda functions live in a private subnet and reach the internet only outbound through the NAT gateway. They reach S3 through a gateway endpoint. The database sits in a privileged subnet with no internet route. Route 53 provides public and private names."
      caption="Staff can leave the building through the concierge (NAT) or a private service lift (VPC endpoint). Nobody outside can start a conversation with them.">
      <Box x={10} y={250} w={110} h={80} title="The street" sub={["Public Internet"]} tone="navy" />
      <Box x={150} y={260} w={100} h={60} title="Main entrance" sub={["Internet gateway"]} tone="navy" ts={12} />
      <Arrow d="M120 290 H150" both />
      <Zone x={280} y={30} w={430} h={530} title="Hotel = VPC" dashed />
      <Zone x={300} y={65} w={390} h={135} title="Public subnet · lobby" linesEnd lines={["0.0.0.0/0 → internet gateway"]} tone="light" />
      <Box x={315} y={125} w={170} h={60} title="NAT Gateway" sub={["concierge: outbound only"]} tone="navy" ts={13} />
      <Box x={505} y={125} w={170} h={60} title="Load balancer" sub={["reception desk"]} ts={13} />
      <Zone x={300} y={225} w={390} h={135} title="Private subnet" linesEnd lines={["0.0.0.0/0 → NAT · S3 → endpoint"]} tone="light" />
      <Box x={315} y={285} w={170} h={60} title="App servers / pods" sub={["the permanent staff"]} ts={13} />
      <Box x={505} y={285} w={170} h={60} title="Lambda in the VPC" sub={["on-call staff, via an ENI"]} ts={13} />
      <Zone x={300} y={385} w={390} h={160} title="VIP subnet" linesEnd lines={["No internet route. App tier only."]} tone="vip" />
      <Box x={315} y={445} w={170} h={60} title="Database (RDS)" sub={["the safe"]} tone="vip" ts={13} />
      <Box x={505} y={445} w={170} h={60} title="Security group" sub={["the staff badge list"]} tone="vip" ts={13} />

      <Arrow d="M200 260 V12 H590 V125" label="guest requests" lx={400} ly={8} />
      <Arrow d="M315 150 H265 V300 H250" label="" />
      <Arrow d="M440 285 V185" dashed label="outbound only" lx={448} ly={217} anchor="start" />
      <Arrow d="M440 345 V445" label="allowed by security group" lx={448} ly={377} anchor="start" />

      <Box x={730} y={50} w={160} h={70} title="Route 53" sub={["the hotel directory"]} tone="navy" />
      <Note x={732} y={140} size={11.5} lines={["Public zone:", "www → load balancer", "Private zone:", "db.internal → database"]} />
      <Arrow d="M730 90 H690 V155 H675" dashed label="" />
      <Box x={730} y={300} w={160} h={70} title="S3 buckets" sub={["the storage rooms"]} tone="navy" />
      <Arrow d="M675 315 H715 V335 H730" />
      <Note x={732} y={395} size={11.5} lines={["Reached through an", "S3 gateway endpoint:", "the traffic never", "leaves the building."]} />
    </Diagram>
  );
}

/* 4. GKE monitoring */
export function GkeMonitoring() {
  return (
    <Diagram id="gke" w={900} h={470} title="GKE monitoring with Google Cloud Observability"
      desc="Metrics from nodes, workloads and the control plane flow through managed collection into Cloud Monitoring. Container logs flow through the logging agent into Cloud Logging, and log-based metrics feed back into Cloud Monitoring. Cloud Monitoring drives dashboards, alert policies, notification channels, SLOs and uptime checks."
      caption="Metrics and logs follow two paths into Google Cloud, then meet in Cloud Monitoring where dashboards, alerts and SLOs are built.">
      <Zone x={10} y={20} w={250} h={430} title="GKE cluster" dashed />
      <Box x={30} y={60} w={210} h={60} title="Nodes and system" sub={["kubelet, cAdvisor, system metrics"]} ts={13} />
      <Box x={30} y={140} w={210} h={60} title="Your workloads" sub={["pods exposing /metrics"]} ts={13} />
      <Box x={30} y={220} w={210} h={60} title="Control plane (optional)" sub={["API server, scheduler metrics"]} ts={13} />
      <Box x={30} y={330} w={210} h={60} title="Container logs" sub={["stdout and stderr"]} ts={13} />
      <Box x={290} y={100} w={150} h={90} title="Managed collection" sub={["PodMonitoring", "resources scrape pods"]} ts={13} />
      <Box x={290} y={320} w={150} h={80} title="Logging agent" sub={["GKE-managed", "ships logs"]} ts={13} />
      <Box x={480} y={100} w={170} h={90} title="Cloud Monitoring" sub={["Managed Service for", "Prometheus + system metrics"]} tone="navy" ts={13} />
      <Box x={480} y={220} w={170} h={60} title="Log-based metrics" sub={["count matching log lines"]} ts={13} />
      <Box x={480} y={320} w={170} h={80} title="Cloud Logging" sub={["log buckets and queries"]} tone="navy" ts={13} />
      <Box x={690} y={40} w={200} h={60} title="Dashboards" sub={["Metrics Explorer · Grafana"]} ts={13} />
      <Box x={690} y={140} w={200} h={60} title="Alert policies" sub={["thresholds, PromQL, log matches"]} ts={13} />
      <Box x={690} y={240} w={200} h={60} title="Notification channels" sub={["email · Slack · PagerDuty"]} ts={13} />
      <Box x={690} y={340} w={200} h={60} title="SLOs and uptime checks" sub={["service monitoring, probes"]} ts={13} />
      <Arrow d="M240 90 L290 130" />
      <Arrow d="M240 170 L290 150" />
      <Arrow d="M240 250 L290 170" />
      <Arrow d="M240 360 H290" />
      <Arrow d="M440 145 H480" />
      <Arrow d="M440 360 H480" />
      <Arrow d="M565 320 V280" />
      <Arrow d="M565 220 V190" />
      <Arrow d="M650 120 H670 V70 H690" />
      <Arrow d="M650 150 L690 170" />
      <Arrow d="M650 175 H670 V370 H690" />
      <Arrow d="M790 200 V240" />
    </Diagram>
  );
}

/* 5. Secure access to private clusters */
export function PrivateAccess() {
  return (
    <Diagram id="priv" w={900} h={520} title="Ways to reach a private Kubernetes cluster"
      desc="An engineer reaches a private cluster through an identity-aware tunnel and a jump host with no public IP, through a managed gateway, or through private connectivity such as a VPN. A separate pull-based GitOps controller or in-VPC runner deploys without any inbound access."
      caption="Every path ends at a private API endpoint. None of them gives the cluster a public address.">
      <Zone x={560} y={20} w={330} h={480} title="Private VPC" dashed />
      <Box x={745} y={50} w={135} h={420} title="Private API" sub={["cluster endpoint", "", "private nodes", "no public IPs", "IAM + RBAC", "audit logs on"]} tone="navy" ts={13} />
      <Box x={10} y={50} w={150} h={60} title="Engineer" sub={["laptop, SSO login"]} ts={13} />
      <Box x={270} y={50} w={210} h={60} title="Identity-aware tunnel" sub={["IAP TCP forwarding · SSM"]} ts={13} />
      <Box x={575} y={50} w={140} h={60} title="Jump host" sub={["no public IP"]} ts={13} />
      <Arrow d="M160 80 H270" />
      <Arrow d="M480 80 H575" />
      <Arrow d="M715 80 H745" />
      <Box x={10} y={170} w={150} h={60} title="Engineer" sub={["gcloud / kubectl"]} ts={13} />
      <Box x={270} y={170} w={210} h={60} title="Managed gateway" sub={["Connect gateway · DNS endpoint"]} ts={13} />
      <Arrow d="M160 200 H270" />
      <Arrow d="M480 200 H745" />
      <Box x={10} y={290} w={150} h={60} title="Office / data centre" sub={["corporate network"]} ts={13} />
      <Box x={270} y={290} w={210} h={60} title="Private connectivity" sub={["VPN · Direct Connect · Interconnect"]} ts={13} />
      <Arrow d="M160 320 H270" />
      <Arrow d="M480 320 H745" />
      <Box x={10} y={410} w={150} h={60} title="Git repository" sub={["reviewed pull requests"]} ts={13} />
      <Box x={270} y={410} w={210} h={60} title="GitOps pull or in-VPC runner" sub={["Argo CD · self-hosted runner"]} ts={13} />
      <Arrow d="M160 440 H270" label="commit" lx={215} ly={430} />
      <Arrow d="M745 440 H480" label="cluster pulls: outbound only" lx={612} ly={430} />
    </Diagram>
  );
}

/* 6. AI agent delegation chain */
export function AgentChain() {
  return (
    <Diagram id="agent" w={900} h={520} title="Delegation chain between AI agents"
      desc="A user delegates to an orchestrator agent, which delegates to a research agent, which calls a data API. At each hop a new short-lived token is issued with narrower scope and a record of who acted on whose behalf. Every hop writes to an append-only audit trail. An identity provider issues the tokens and a policy engine checks each call."
      caption="Each hop gets its own identity, a narrower scope and a shorter lifetime. The chain of delegation travels with the token and ends up in the audit trail.">
      <Box x={10} y={40} w={140} h={70} title="User" sub={["a named human"]} tone="navy" />
      <Box x={200} y={40} w={170} h={70} title="Orchestrator agent" sub={["agent-id: orch-01"]} />
      <Box x={420} y={40} w={170} h={70} title="Research agent" sub={["agent-id: research-07"]} />
      <Box x={640} y={40} w={170} h={70} title="Data API / tool" sub={["the resource"]} tone="navy" />
      <Arrow d="M150 75 H200" />
      <Arrow d="M370 75 H420" />
      <Arrow d="M590 75 H640" />
      <Box x={75} y={140} w={200} h={110} title="Token 1" sub={["sub: orch-01", "act: user:priya", "scope: research:request", "ttl: 10 min"]} tone="plain" ts={13} />
      <Box x={295} y={140} w={200} h={110} title="Token 2" sub={["sub: research-07", "act: orch-01 → user:priya", "scope: data:read (narrowed)", "ttl: 5 min"]} tone="plain" ts={13} />
      <Box x={515} y={140} w={200} h={110} title="Token 3" sub={["sub: research-07", "aud: data-api", "scope: data:read:sales-q4", "ttl: 2 min"]} tone="plain" ts={13} />
      <Arrow d="M175 82 V140" dashed />
      <Arrow d="M395 82 V140" dashed />
      <Arrow d="M615 82 V140" dashed />
      <Box x={10} y={300} w={880} h={90} title="Append-only audit trail" sub={["Every hop records: which agent · on whose behalf · which instruction (reference or hash) · which tool and resource · decision · trace id"]} tone="vip" />
      <Arrow d="M175 250 V300" />
      <Arrow d="M395 250 V300" />
      <Arrow d="M615 250 V300" />
      <Box x={10} y={420} w={430} h={80} title="Identity provider and token service" sub={["Issues short-lived tokens", "and narrows scope at every hop"]} />
      <Box x={470} y={420} w={420} h={80} title="Policy engine" sub={["Checks every tool call against the agent's permissions", "Deny by default"]} />
    </Diagram>
  );
}
