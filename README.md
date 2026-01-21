# SCRUM Work Items Generator

A VS Code Chat Participant extension that generates Azure DevOps work items from natural language descriptions using GitHub Copilot Chat.

## Features

- Generate User Stories, Product Backlog Items (PBIs), and Tasks from plain English descriptions
- Automatic scope detection (small → PBI, medium → multiple PBIs, large → User Story + PBIs)
- Task activity classification (Deployment, Design, Development, Documentation, Requirements, Testing)
- Export to CSV format compatible with Azure DevOps import
- Multiple output modes: minimal, standard, and comprehensive

## Requirements

- VS Code 1.85.0 or higher
- GitHub Copilot Chat extension

## Usage

Open Copilot Chat and use the `@scrum` participant:

```
@scrum Add user authentication with OAuth support
```

### Commands

| Command | Description |
|---------|-------------|
| `@scrum <description>` | Generate work items with standard fields |
| `@scrum /minimal <description>` | Generate with minimal fields (Title, Description, Acceptance Criteria) |
| `@scrum /comprehensive <description>` | Generate with all fields including Area Path, Sprint, Dependencies, Risk notes |
| `@scrum /csv <description>` | Output in CSV format for Azure DevOps import |

### Examples

**Small scope** (single capability):
```
@scrum Add a logout button to the navigation bar
```
→ Generates one PBI with Tasks

**Medium scope** (multiple related capabilities):
```
@scrum Add password reset and account lockout functionality
```
→ Generates multiple PBIs with Tasks

**Large scope** (feature with distinct parts):
```
@scrum Build a complete user notification system with email, SMS, and in-app notifications
```
→ Generates User Story + PBIs + Tasks

**CSV export**:
```
@scrum /csv Create API endpoints for task management
```
→ Outputs CSV ready for Azure DevOps import

## Work Item Structure

### User Story (large scope only)
- Title
- Description
- Priority (1-4)
- Tags

### Product Backlog Item (PBI)
- Title
- Description
- Acceptance Criteria
- Effort (1, 2, 3, 5, 8, 13)
- Priority (1-4)
- Tags
- Tasks

### Task
- Title
- Activity (Deployment, Design, Development, Documentation, Requirements, Testing)

## Effort Guide

| Effort | Complexity |
|--------|------------|
| 1 | Trivial - simple text change, config update |
| 2 | Small - single component, straightforward logic |
| 3 | Medium - multiple components or moderate logic |
| 5 | Moderate - cross-cutting concerns, some unknowns |
| 8 | Large - significant feature, integration work |
| 13 | Very large - complex, multiple systems involved |

## Installation

### From VSIX

1. Download the `.vsix` file
2. In VS Code: `Cmd+Shift+P` → "Extensions: Install from VSIX..."
3. Select the downloaded file

### From Source

```bash
git clone <repo-url>
cd vscode-scrum-extension
npm install
npm run compile
vsce package
```

## License

MIT License - see [LICENSE](LICENSE) for details.

This software is provided "as is", without warranty of any kind. Use at your own risk.
