import { Box, Lane, Down } from "./diagram";

export function MlopsDiagram() {
  return (
    <figure aria-labelledby="ml-cap" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
      <figcaption id="ml-cap" className="mb-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">AI · MLOps · Kubernetes · AWS and Google Cloud</p>
        <p className="text-xl font-bold text-navy-900">Enterprise MLOps platform architecture</p>
      </figcaption>

      <div className="space-y-1">
        <Lane n="01" title="Experimentation and tracking">
          <Box n={{ title: "Data scientists", sub: "Notebooks and training code" }} />
          <Box n={{ title: "Experiment tracking", sub: "Runs, parameters, metrics and artifacts in MLflow" }} />
        </Lane>
        <Down label="trained models logged with their signature" />
        <Lane n="02" title="Model registry and governance">
          <Box n={{ title: "MLflow Model Registry", sub: "Versioned models and promotion between stages" }} />
          <Box n={{ title: "Model signature", sub: "Declared input and output schema stored with every model version", tag: "Contract" }} />
        </Lane>
        <Down label="registered model version deployed" />
        <Lane n="03" title="Inference and serving">
          <Box n={{ title: "KServe inference endpoints", sub: "Real-time model serving on Kubernetes" }} />
          <Box n={{ title: "Endpoint authentication", sub: "Only authenticated clients can call a model endpoint", tag: "Access control" }} />
          <Box n={{ title: "Signature validation", sub: "Requests checked against the model's input schema", tag: "Request contract" }} />
          <Box n={{ title: "Ray Serve", sub: "Python-native serving and orchestration for model workloads" }} />
        </Lane>
        <Down label="runs on shared, elastic GPU capacity" />
        <Lane n="04" title="GPU and scaling">
          <Box n={{ title: "GPU provisioning", sub: "GPU nodes provisioned on demand for training and inference" }} />
          <Box n={{ title: "GPU sharing", sub: "Multiple models share GPU capacity to raise utilisation", tag: "Cost efficiency" }} />
          <Box n={{ title: "Autoscaling", sub: "Endpoints scale out with request load" }} />
          <Box n={{ title: "Scale-in when idle", sub: "Unused endpoints release compute when no traffic needs them", tag: "Cost efficiency" }} />
        </Lane>
        <Down label="telemetry and new data feed back" />
        <Lane n="05" title="Continuous training and observability">
          <Box n={{ title: "Continuous training", sub: "Automated retraining pipelines built with Ray", tag: "Feedback loop" }} />
          <Box n={{ title: "ML observability", sub: "Endpoint, model and infrastructure monitoring" }} />
        </Lane>
        <Down label="foundation" />
        <Lane n="06" title="Cloud integration">
          <Box n={{ title: "AWS integration", sub: "Cloud storage, identity and compute integrated with the platform" }} />
          <Box n={{ title: "Google Cloud integration", sub: "Cloud storage, identity and compute integrated with the platform" }} />
          <Box n={{ title: "Kubernetes", sub: "Common orchestration layer across both clouds" }} />
        </Lane>
      </div>
      <p className="mt-4 text-xs text-slate-500">The retrained model is logged and registered again, completing the loop from continuous training back to the registry.</p>
    </figure>
  );
}
