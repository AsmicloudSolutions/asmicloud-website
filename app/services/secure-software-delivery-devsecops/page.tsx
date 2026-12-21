import { PageHero, Section, Chips, Button } from "@/components/ui";
import { PipelineDiagram } from "@/components/PipelineDiagram";
import { JsonLd } from "@/components/JsonLd";
import { PRINCIPLES } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMeta(
  "Secure Software Delivery and DevSecOps Consulting",
  "Secure CI/CD implementation: pull request validation, Trivy scanning, immutable artifact promotion, approval gates and runtime monitoring.",
  "/services/secure-software-delivery-devsecops/",
);

export default function Page() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: "Secure Software Delivery and DevSecOps", provider: { "@type": "Organization", name: SITE.name, url: SITE.url }, url: `${SITE.url}/services/secure-software-delivery-devsecops/` }} />
      <PageHero kicker="Secure Software Delivery and DevSecOps" title="From Code Commit to Production: Secure, Automated and Governed Software Delivery.">
        Security and governance belong throughout the delivery lifecycle, not in a check at the end. We design pipelines where every stage has an owner, an automated control and an audit trail.
      </PageHero>
      <Section kicker="The workflow" title="Thirteen stages, with security gates where they matter">
        <PipelineDiagram />
      </Section>
      <Section kicker="Principles" title="Security principles we build in" tone="soft"><Chips items={PRINCIPLES} /></Section>
      <Section title="Scanning and posture: two different jobs">
        <p className="max-w-3xl">Trivy scans source, dependencies, filesystems, container images and Infrastructure-as-Code for vulnerabilities, misconfigurations and secrets inside the pipeline. On Google Cloud, Security Command Center provides cloud security posture and threat visibility across supported resources and services. They are complementary: Security Command Center is not a replacement for source-code vulnerability scanning.</p>
        <div className="mt-8 bg-navy-900 rounded-2xl p-8 text-white"><p className="text-xl font-semibold">Want a secure delivery pipeline for your platform?</p><div className="mt-4"><Button href="/contact/">Let's Engineer Your Cloud Platform</Button></div></div>
      </Section>
    </>
  );
}
