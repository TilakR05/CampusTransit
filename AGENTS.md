# AGENTS.md

This file provides general instructions for any developer or AI coding assistant working on the **CampusTransit: Intelligent College Transportation Management System** repository. It is intentionally tool-agnostic.

---

## Project Context

- **Project Name:** CampusTransit
- **Project Title:** CampusTransit: Intelligent College Transportation Management System
- **Institution:** P P Savani University
- **Team:** 3 college students
- **Timeline:** 8–12 weeks
- **Budget:** ₹0 (use only free, open-source, or free-tier tools)
- **Development Environment:** Google Antigravity
- **Demonstration Environment:** VS Code with manual terminal commands
- **Goal:** Build a simple, beginner-friendly academic working prototype with clean, readable code.

## Core Rules

1. **Keep It Simple:**
   - Write beginner-friendly, well-commented code.
   - Avoid over-engineering, microservices, complex state management, or unnecessary abstractions.
   - Avoid excessive animations, gradients, and decorative elements.
   - Do not add features outside [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md) without updating the docs first.

2. **Respect Project Constraints:**
   - ₹0 budget: Never introduce paid APIs, paid hosting, or paid databases.
   - Do not change finalized project decisions in [docs/DECISIONS.md](docs/DECISIONS.md) without team approval.
   - Do not commit to a Gujarati speech/translation implementation until feasibility testing is completed and recorded.
   - Maintain compatibility with both Google Antigravity and VS Code; the project must run using standard manual terminal commands without requiring any AI tool.

3. **Documentation Discipline:**
   - Update documentation after every development milestone.
   - Keep **planned work** separate from **actual completed work** in [docs/PROJECT_LOG.md](docs/PROJECT_LOG.md) and [docs/ROADMAP.md](docs/ROADMAP.md).
   - Do not mark unimplemented features as completed.
   - Record any major technical or design choice in [docs/DECISIONS.md](docs/DECISIONS.md).

4. **UI & UX Standards:**
   - Follow [docs/UI_GUIDELINES.md](docs/UI_GUIDELINES.md): minimal dashboard, college-style login page, responsive layout, and planned PWA support.

5. **Code Quality:**
   - Use clear variable and function names.
   - Keep files small and organized.
   - Never commit secrets, API keys, or `.env` files.
