# Architecture rules

- Keep lesson conceptual comparisons in focused components using native SVG for exact Chen shapes; Mermaid remains the UML renderer because the notations have different rendering requirements.
- Keep Gerenciamento Ágil de Projetos lesson metadata in `src/data/gerenciamento-agil.ts` and shared lesson presentation in `src/components/gerenciamento-agil/`; this keeps menu, routes and lesson navigation synchronized.
