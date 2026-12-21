import { H2, H3, P, UL, OL, Callout, Code, Table } from "@/components/blog/prose";
import { AgentChain } from "@/components/blog/diagrams";

export default function Post() {
  return (
    <>
      <P>When one AI agent hands work to another, which of them acted, on whose behalf, with what permission, and on which instruction? If you cannot answer those four questions from a log, you do not control your agents, you only run them.</P>
      <P>This post explains why agents need identities of their own, and how assumed identities, token exchange and audit logs let you track permissions, actions and delegation.</P>

      <H2>The problem: agents act, and chains of agents multiply risk</H2>
      <P>An agent calls tools, reads data, writes to systems and sometimes instructs other agents. Many deployments quietly give all of this a single shared API key, or run it all with the signed-in user's full token. That causes four problems.</P>
      <UL items={[
        <><strong>No accountability.</strong> The log says "the service account did it". Which agent, and why?</>,
        <><strong>Over-broad permissions.</strong> A shared key must carry the union of everything any agent needs.</>,
        <><strong>No delegation trail.</strong> When agent A tells agent B to act, nothing records that B acted at A's request, or that A was acting for a person.</>,
        <><strong>Unbounded blast radius.</strong> If an agent is tricked by a prompt injection inside a document it reads, it can do whatever the shared credential can do.</>,
      ]} />
      <Callout title="Instructions between agents are untrusted input">
        <P>A message from another agent, or text fetched from a web page, can contain instructions an attacker wrote. Identity does not stop the agent from being fooled. It limits what a fooled agent is able to do, and it shows afterwards what happened.</P>
      </Callout>

      <H2>What identity gives you</H2>
      <Table head={["Question", "What answers it"]} rows={[
        ["Who is this agent?", "A unique, verifiable identity per agent, never a shared one."],
        ["What may it do?", "Permissions attached to that identity, following least privilege."],
        ["On whose behalf?", "A delegation chain carried in the credential: user, then agent, then agent."],
        ["What instruction triggered this?", "A reference or hash of the instruction, recorded with the action and a trace ID."],
        ["What did it actually do?", "An append-only audit log keyed by agent identity."],
      ]} />

      <H2>The delegation chain</H2>
      <AgentChain />
      <P>A user asks an orchestrator agent to produce a sales report. The orchestrator delegates research to a second agent, which calls a data API. At each hop three things happen:</P>
      <OL items={[
        "The calling agent asks the token service for a new, short-lived credential for the next agent.",
        "The token service issues it with narrower scope and a shorter lifetime than the caller's own, and records who is acting for whom.",
        "The policy engine checks the final tool call against that token. Anything outside the scope is denied.",
      ]} />
      <P>This is scope attenuation: authority can only shrink as it moves down the chain, never grow.</P>

      <H2>How to implement it</H2>
      <H3>1. Give every agent its own identity</H3>
      <P>Treat each agent as a workload, like a microservice. In the cloud this means its own role or service account, not a shared one. Workload identity standards such as SPIFFE can issue verifiable identities to software.</P>

      <H3>2. Use assumed identities with short lifetimes</H3>
      <P>Agents should hold no permanent secrets. They request temporary credentials by assuming a role or impersonating a service account.</P>
      <UL items={[
        <><strong>AWS:</strong> AssumeRole through STS. Set a source identity, which stays attached through role chaining, and session tags such as the task ID. CloudTrail then shows the agent identity on every call.</>,
        <><strong>Google Cloud:</strong> service account impersonation and Workload Identity Federation, with Cloud Audit Logs recording both the caller and the impersonated account.</>,
        <><strong>Between your own services and agents:</strong> OAuth 2.0 Token Exchange (RFC 8693), which defines an <code>act</code> claim for exactly this delegation case.</>,
      ]} />
      <Code title="AWS CLI: assume a role as a specific agent, tagged with the task" code={`aws sts assume-role \\
  --role-arn arn:aws:iam::111122223333:role/research-agent \\
  --role-session-name research-07-task-4812 \\
  --source-identity research-07 \\
  --tags Key=task-id,Value=4812 \\
  --duration-seconds 900`} />

      <H3>3. Carry the delegation chain in the token</H3>
      <Code title="Example claims of a delegated agent token (illustrative)" code={`{
  "iss": "https://tokens.example.com",
  "sub": "agent:research-07",
  "act": { "sub": "agent:orch-01", "act": { "sub": "user:priya" } },
  "aud": "data-api",
  "scope": "data:read:sales-q4",
  "jti": "9c1f3e0a",
  "task_id": "4812",
  "exp": 1766318400
}`} />
      <P>The data API reads the claims, sees that research-07 is acting for orch-01 who is acting for Priya, and evaluates policy against all three.</P>

      <H3>4. Log every hop, with a trace ID</H3>
      <P>Pass a trace identifier, for example the W3C <code>traceparent</code> header from OpenTelemetry, along every agent-to-agent message and tool call. Then a single query can rebuild what one user request caused across all agents.</P>
      <Code title="Example audit record for one tool call (illustrative)" code={`{
  "time": "2026-12-21T10:42:07Z",
  "trace_id": "4bf92f3577b34da6a3ce929d0e0e4736",
  "agent": "agent:research-07",
  "on_behalf_of": ["agent:orch-01", "user:priya"],
  "instruction_ref": "msg:orch-01/8812#sha256:ab12...",
  "tool": "data-api.read",
  "resource": "sales/q4/summary",
  "decision": "allow",
  "policy": "sales-read-v3"
}`} />
      <P>Store the instruction as a reference or hash, not a copy, when it may contain personal or confidential data. You keep the proof that it existed without duplicating the data.</P>

      <H3>5. Enforce at the tool, not only in the prompt</H3>
      <P>Telling an agent in its prompt to stay within limits is a hope, not a control. Put authorisation checks in the API, gateway or tool server, deny by default, and require approval from a human for high-impact actions such as payments, deletions or permission changes.</P>

      <H2>Checklist</H2>
      <UL items={[
        "Every agent has its own identity. No shared keys.",
        "Credentials are short-lived and obtained by assuming a role or exchanging a token.",
        "Each hop narrows scope and lifetime.",
        "The delegation chain travels with the credential.",
        "Every tool call is logged with agent, delegator chain, instruction reference, decision and trace ID.",
        "Policies are enforced at the tool or API, deny by default.",
        "High-impact actions need human approval.",
        "Logs are append-only and monitored for unusual agent behaviour.",
      ]} />
      <Callout title="Note on standards">
        <P>Agent identity standards are still evolving. The building blocks above (workload identity, STS and impersonation, OAuth token exchange and OpenTelemetry) exist today and combine well. Check current specifications for your platform before implementing.</P>
      </Callout>
    </>
  );
}
