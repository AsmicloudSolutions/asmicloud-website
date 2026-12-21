import { H2, H3, P, UL, Callout, Code, Table } from "@/components/blog/prose";
import { GkeMonitoring } from "@/components/blog/diagrams";

export default function Post() {
  return (
    <>
      <P>A GKE cluster produces a great deal of telemetry. Google Cloud's observability stack can collect it with little setup, but you still have to decide what to watch and what should wake someone up. This post shows an architecture we use as a starting point, and the alerts that matter most.</P>
      <GkeMonitoring />

      <H2>The pieces</H2>
      <Table head={["Component", "Role"]} rows={[
        ["GKE system metrics", "Node, container and Kubernetes object metrics sent to Cloud Monitoring by GKE itself."],
        ["Managed Service for Prometheus", "Google-run Prometheus-compatible storage and querying. You scrape pods with PodMonitoring resources and query with PromQL."],
        ["Cloud Logging", "Collects container stdout and stderr and Kubernetes events. Searchable, with retention you control."],
        ["Log-based metrics", "Turn matching log lines into metrics you can chart and alert on."],
        ["Alert policies and notification channels", "Define what is unhealthy and who is told, by email, Slack, PagerDuty or webhook."],
        ["Uptime checks and SLOs", "Synthetic probes from outside the cluster, and error budgets for services."],
      ]} />

      <H2>Step 1: turn on the collection</H2>
      <P>On current GKE versions, system metrics and managed Prometheus collection are on by default for new clusters. For an existing cluster, enable them explicitly and choose which signals to send. Check the flags against the current gcloud reference for your version.</P>
      <Code title="gcloud: enable managed collection and workload logs" code={`gcloud container clusters update CLUSTER_NAME \\
  --region REGION \\
  --enable-managed-prometheus \\
  --monitoring=SYSTEM,API_SERVER,SCHEDULER,CONTROLLER_MANAGER \\
  --logging=SYSTEM,WORKLOAD`} />

      <H2>Step 2: scrape your application</H2>
      <P>If your pods expose Prometheus metrics, tell managed collection where to find them with a PodMonitoring resource.</P>
      <Code title="PodMonitoring: scrape the payments service every 30 seconds" code={`apiVersion: monitoring.googleapis.com/v1
kind: PodMonitoring
metadata:
  name: payments
  namespace: shop
spec:
  selector:
    matchLabels:
      app: payments
  endpoints:
    - port: metrics
      interval: 30s`} />

      <H2>Step 3: alert on symptoms first</H2>
      <P>Alert on what users feel, then add cause-based alerts for the things that predict an outage. A good starter set:</P>
      <Table head={["Layer", "Alert", "Why"]} rows={[
        ["Service", "Error ratio above threshold for 5 minutes", "Users are seeing failures."],
        ["Service", "Latency above target at the 95th percentile", "Users are seeing slowness."],
        ["Workload", "Pod restarts or CrashLoopBackOff", "A deployment is unhealthy."],
        ["Workload", "Pods unschedulable or replicas below desired", "The cluster cannot run the workload."],
        ["Node", "Memory or disk pressure, nodes NotReady", "Capacity is about to run out."],
        ["Edge", "Uptime check failing from multiple regions", "The service is down from the outside."],
      ]} />
      <P>An error-ratio alert written in PromQL, which Cloud Monitoring alerting supports:</P>
      <Code title="PromQL alert: more than 2% of requests failing" code={`sum(rate(http_requests_total{job="payments", status=~"5.."}[5m]))
/
sum(rate(http_requests_total{job="payments"}[5m]))
> 0.02`} />
      <Callout title="Why alert on the symptom?">
        <P>CPU at 90% may be fine. Users getting errors is never fine. Symptom-based alerts page you when there is user impact, and cause-based alerts go to a ticket queue so they do not train the team to ignore pages.</P>
      </Callout>

      <H2>Step 4: add synthetic checks and SLOs</H2>
      <P>Metrics from inside the cluster cannot tell you the load balancer, DNS or certificate is broken. An uptime check probes your public endpoint from outside Google's network and alerts when it fails from several locations. Pair it with a service-level objective, for example 99.9% of requests succeed over 30 days. Cloud Monitoring tracks the error budget and can alert when you are burning it too fast.</P>

      <H2>Step 5: route the alerts to people</H2>
      <UL items={[
        "Create notification channels for the on-call tool and a team chat room.",
        "Send urgent, user-impacting alerts to the pager, and everything else to chat or a ticket queue.",
        "Put a link to a runbook in each alert's documentation field, so whoever is paged knows the first three things to check.",
      ]} />

      <H2>Cost and noise</H2>
      <UL items={[
        "Metric volume drives cost. Scrape only what you use, and drop high-cardinality labels such as user or request IDs.",
        "Choose the log retention that your audit needs, and exclude noisy health-check logs.",
        "Review alerts monthly. Delete or tune any alert that fired without anyone acting on it.",
      ]} />
      <H3>Where to go next</H3>
      <P>Add Cloud Trace or OpenTelemetry for request tracing across services, and put your dashboards and alert policies in Terraform so they are reviewed like code.</P>
    </>
  );
}
