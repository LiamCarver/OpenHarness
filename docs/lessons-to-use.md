# Lessons to Use

This document captures practical lessons to apply while building OpenHarness.

## Discover user flows with low-fidelity interfaces

Avoid building a high-fidelity frontend, such as a complete React application, while the core user flows are still uncertain. A polished interface can make an unclear workflow look finished and make expensive assumptions harder to challenge.

Start with the simplest useful representation of the interaction:

- plain Markdown or text descriptions;
- CLI commands;
- PowerShell scripts;
- simple forms or wireframes;
- scenario fixtures and recorded workflow runs.

Use these low-fidelity tools to explore questions such as:

- What does the user need to configure first?
- Which decisions require approval?
- What information must be visible during execution?
- Which concepts are reusable definitions versus run-specific state?
- What evidence does the user expect to inspect afterward?

Only promote a flow into a richer frontend once the underlying concepts, transitions, permissions, and evidence requirements are understood. The frontend should express a validated workflow model rather than determine that model through visual complexity.

This supports the broader engineering principle of using deterministic, inexpensive tools to resolve uncertainty before investing in more elaborate implementation.
