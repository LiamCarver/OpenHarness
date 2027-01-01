# OpenHarness

OpenHarness is a free, open-source, local-first software engineering harness designed to help relatively small locally hosted language models produce and maintain software to a high engineering standard.

Its central premise is:

> Models propose; deterministic software validates, authorizes, executes, and records evidence.

The project is intended for individuals, open-source communities, platform teams, and organizations that want disciplined, inspectable AI-assisted engineering without mandatory dependence on proprietary frontier-model inference.

## What OpenHarness is trying to achieve

OpenHarness combines:

- Declarative, reviewable engineering workflows.
- Deterministic execution controls and policy enforcement.
- Model-agnostic local or remote inference.
- MCP-based integrations with external tools and systems.
- Strong unit, integration, and end-to-end testing.
- Traceability between requirements, documentation, code, tests, changes, and evidence.
- Structured logs, metrics, traces, artifacts, and replayable workflow events.

The first compelling demonstration is deliberately modest: use a small local model to build and maintain a well-tested To Do application with linked documentation, meaningful verification, and useful operational evidence.

## Architectural direction

The initial system should be a TypeScript monorepo and a local-first modular monolith:

- React, TypeScript, and Vite for the browser application.
- NestJS with the Fastify adapter for the backend API.
- SQLite for local workflow state, events, and metadata.
- A filesystem artifact store for reports, logs, traces, and other large outputs.
- LM Studio through an OpenAI-compatible provider adapter.
- MCP as the integration protocol for arbitrary external tools and systems.
- Server-Sent Events for streamed workflow updates, with ordinary HTTP for commands and approvals.
- Vitest, MSW, and Playwright for unit, integration, and browser E2E testing.

The backend API should remain separate from the framework-independent domain packages. NestJS should handle HTTP, dependency wiring, lifecycle management, and infrastructure composition; workflow rules and execution policies should remain reusable outside NestJS.

## Core concepts

OpenHarness should distinguish clearly between:

```text
WorkflowDefinition  reusable, versioned configuration
WorkflowDraft       editable proposed configuration
ExecutionPlan       validated and authorized compiled plan
WorkflowRun         one execution with events, artifacts, and evidence
```

The normal configuration pipeline is:

```text
User, UI, or model proposal
  → typed configuration commands
  → validation and graph checks
  → policy and capability checks
  → compiled execution plan
  → approval where required
  → execution and evidence recording
```

The model must not serialize authoritative final YAML, authorize its own tool calls, or weaken the policies governing its work.

## Initial project structure

The intended structure is small and modular:

```text
apps/
  server/       NestJS API and runtime composition
  web/          React application
packages/
  llm/          provider-neutral model contracts and adapters
  mcp/          MCP connections, discovery, and invocation
  workflow/     definitions, validation, policies, and state transitions
  orchestration/ agent loop and execution coordination
  persistence/ SQLite and artifact storage
  observability/ logs, traces, and telemetry contracts
  isolation/    filesystem, process, network, and secret boundaries
scenarios/      canonical test and demo scenarios
tests/          integration, E2E, and live-model tests
workflows/      versioned workflow templates and examples
docs/           project documentation
```

## Development approach

OpenHarness should practice its own principles while being built. A small bootstrap workflow runner can provide an early, deterministic foundation using PowerShell steps. It can execute repeatable tasks, capture outputs and exit codes, record artifacts, and create historical run manifests before the full model-driven workflow engine exists.

The project should also discover user flows with low-fidelity tools—such as Markdown, CLI commands, PowerShell scripts, wireframes, and scenario fixtures—before investing in a high-fidelity frontend. This helps validate concepts, permissions, transitions, and evidence requirements before encoding uncertain assumptions in a polished React application.

## Suggested progression

### Early

- Build the model and MCP integration modules.
- Create a minimal agent loop.
- Define typed workflows and one-step execution.
- Persist structured events.
- Generate canonical YAML through the harness.
- Provide a simple UI and comprehensive test scenarios.

### Next

- Add workflow DAG execution.
- Add approvals, diffs, and effective-configuration inspection.
- Support conversational configuration edits.
- Add replay, reconnection, cancellation, and restart recovery.
- Add traceability links and quality gates.

### Later and research-oriented

- Rich code intelligence and graph-backed context.
- Adaptive decomposition and optional classifier routing.
- MAKER-inspired decomposition, voting, and red-flagging experiments.
- Shared private inference infrastructure.
- Multi-user deployment and organizational policy rollout.

## Evaluation principles

Evaluation should compare:

1. A baseline agent with a fixed small model.
2. Successive OpenHarness versions with that same model.
3. The same harness with stronger models, to separate harness benefits from model benefits.

Measure task completion, human intervention, regressions, verification quality, documentation traceability, observability, time, inference cost, infrastructure cost, and—where practical—energy use. Keep held-out tasks and independent evaluator findings separate from the model’s development context.

## Documentation

- [Lessons to Use](docs/lessons-to-use.md)
- [Original philosophy](docs/inspiration/01-philosophy.md)
- [Original vision](docs/inspiration/02-vision.md)
- [Proposed functionality](docs/inspiration/03-functionality.md)
- [Engineering architecture](docs/inspiration/04-engineering.md)

The documents under `docs/inspiration/` are the original project direction and proposal. The root README and newer documentation describe the evolving implementation choices.

## Current status

OpenHarness is in the architecture and discovery phase. The initial implementation should begin with a small, testable vertical slice rather than a complete autonomous software factory.
