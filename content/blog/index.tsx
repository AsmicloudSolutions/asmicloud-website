import type { ComponentType } from "react";
import Hotel1 from "./hotel-1";
import Hotel2 from "./hotel-2";
import Gke from "./gke";
import PrivateK8s from "./private-k8s";
import AgentIdentity from "./agent-identity";

export const BODIES: Record<string, ComponentType> = {
  "aws-networking-hotel-analogy-organizations-accounts-vpc": Hotel1,
  "aws-private-subnets-nat-gateway-lambda-route53-s3-hotel": Hotel2,
  "gke-monitoring-google-cloud-observability": Gke,
  "secure-access-to-private-kubernetes-clusters": PrivateK8s,
  "why-ai-agents-need-identity": AgentIdentity,
};
