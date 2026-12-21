import { Box, Lane, Down } from "./diagram";

export function SreDiagram() {
  return (
    <figure aria-labelledby="sre-cap" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
      <figcaption id="sre-cap" className="mb-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">SRE · Platform reliability · Kubernetes · Observability</p>
        <p className="text-xl font-bold text-navy-900">Reliability operating model for critical services</p>
      </figcaption>
      <div className="space-y-1">
        <Lane n="01" title="Platform foundation">
          <Box n={{ title: "Existing platform, enhanced", sub: "Reliability engineering built on top of the customer's current platform" }} />
          <Box n={{ title: "Kubernetes", sub: "Container platform for application workloads" }} />
          <Box n={{ title: "CI/CD", sub: "Automated, repeatable build and release" }} />
          <Box n={{ title: "Operational automation", sub: "Routine operations scripted and repeatable" }} />
        </Lane>
        <Down label="services instrumented and probed" />
        <Lane n="02" title="Detection">
          <Box n={{ title: "Monitoring and dashboards", sub: "Service, application and infrastructure health in one place" }} />
          <Box n={{ title: "Synthetic tests", sub: "Scheduled probes exercise critical services from the outside, before users report problems", tag: "Proactive" }} />
          <Box n={{ title: "Alerting", sub: "Alerts raised and routed when a service goes down or degrades", tag: "Service-down alerts" }} />
        </Lane>
        <Down label="alert triggers response" />
        <Lane n="03" title="Incident response">
          <Box n={{ title: "Incident triage", sub: "Alerts assessed, prioritised and assigned" }} />
          <Box n={{ title: "Runbooks", sub: "Documented, repeatable steps for known failure modes", tag: "Standardised response" }} />
          <Box n={{ title: "Root Cause Analysis", sub: "Findings feed back into automation, alerts and runbooks" }} />
        </Lane>
        <Down label="measured against targets" />
        <Lane n="04" title="Reliability targets and resilience">
          <Box n={{ title: "99.8% SLA", sub: "Reliability target for critical services, equal to roughly 17.5 hours of allowed downtime a year", tag: "Critical services" }} />
          <Box n={{ title: "Disaster recovery", sub: "Recovery planning so critical services can be restored after a major failure" }} />
        </Lane>
        <Down label="evidence of controls" />
        <Lane n="05" title="Governance">
          <Box n={{ title: "SOC audit support", sub: "Operational evidence and processes prepared for audit", tag: "Compliance" }} />
        </Lane>
      </div>
      <p className="mt-4 text-xs text-slate-500">Lessons from each incident improve monitoring, runbooks and automation, closing the reliability loop.</p>
    </figure>
  );
}
