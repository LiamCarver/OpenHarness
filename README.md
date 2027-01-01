# OpenHarness

OpenHarness is a free, open-source, local-first software engineering harness for helping small language models produce well-tested, traceable, observable software.

> Models propose; deterministic software validates, authorizes, executes, and records evidence.

## Direction

- TypeScript monorepo.
- React and Vite web app.
- NestJS backend API.
- SQLite local state.
- LM Studio through an OpenAI-compatible client.
- MCP integrations.
- Typed workflows and recorded execution events.

The initial system is a local modular monolith. The first useful demonstration is a small application built and maintained with tests, documentation, and execution evidence.

## Core concepts

```text
WorkflowDefinition  reusable configuration
WorkflowDraft       editable configuration
ExecutionPlan       validated execution
WorkflowRun         recorded execution
```

Models may propose changes. The harness validates configuration, applies policy, executes approved plans, and records evidence.

## Development

The project uses low-fidelity experiments before high-fidelity interfaces. Markdown, PowerShell, CLI flows, and scenario fixtures are preferred while user flows are still being established.

The project should use its own workflows as those workflows become available.

## Documentation

- [Lessons to Use](docs/lessons-to-use.md)
- [Original philosophy](docs/inspiration/01-philosophy.md)
- [Original vision](docs/inspiration/02-vision.md)
- [Original functionality](docs/inspiration/03-functionality.md)
- [Original engineering direction](docs/inspiration/04-engineering.md)
