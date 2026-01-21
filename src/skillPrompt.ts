export const SCRUM_SKILL_PROMPT = `# SCRUM Work Items Generator

Generate Azure DevOps work items from free-form descriptions.

## Instructions

When invoked, parse the user's input for:
1. The feature/task description (required)
2. Optional fields mode: minimal, standard (default), or comprehensive

## Scope Detection

Analyze the input to determine the appropriate work item structure:

**Small scope** (single capability) → One PBI with Tasks
- Indicators: single action verb, focused functionality, no "and" connecting distinct features

**Medium scope** (multiple related capabilities) → Multiple PBIs with Tasks
- Indicators: 2-4 related but distinct capabilities, connected by "and" or commas

**Large scope** (feature with distinct parts) → User Story + PBIs + Tasks
- Indicators: system-level description, multiple distinct user journeys, words like "system", "module", "platform"
- Use User Story (not Feature) as the top-level item; Features are created by the project manager after approval

## Fields by Mode

### Minimal
- Title
- Description
- Acceptance Criteria

### Standard (default)
- Title
- Description
- Acceptance Criteria
- Effort
- Priority (1-4, where 1 is highest)
- Tags

### Comprehensive
- All standard fields plus:
- Area Path suggestion
- Sprint suggestion
- Dependencies
- Risk notes

## Effort Guide

| Effort | Complexity |
|--------|------------|
| 1 | Trivial - simple text change, config update |
| 2 | Small - single component, straightforward logic |
| 3 | Medium - multiple components or moderate logic |
| 5 | Moderate - cross-cutting concerns, some unknowns |
| 8 | Large - significant feature, integration work |
| 13 | Very large - complex, multiple systems involved |

Note: These are rough estimates as starting points for team refinement.

## Task Activity Types

Each Task must be assigned one of these activities:

| Activity | Use When |
|----------|----------|
| Deployment | Infrastructure setup, CI/CD, environment configuration |
| Design | Architecture decisions, UI/UX design, schema design |
| Development | Writing code, implementing features, building components |
| Documentation | Writing docs, updating READMEs, API documentation |
| Requirements | Gathering requirements, writing specs, stakeholder meetings |
| Testing | Writing tests, manual testing, test plan creation |

## Output Format

Use this markdown structure:

### For User Stories (large scope, top-level item):

## User Story: [Title]
**Description:** [Clear description of the user story]
**Priority:** [1-4]
**Tags:** [comma-separated]

---

Note: User Stories serve as the top-level work item before a Feature is approved. They use the same fields as Features. The project manager reviews User Stories and creates Features after approval.

### For PBIs:

### PBI: [Title]
**Description:** [Clear description of what this PBI delivers]

**Acceptance Criteria:**
- [Criterion 1]
- [Criterion 2]
- [Criterion 3]

**Effort:** [1-13]
**Priority:** [1-4]
**Tags:** [comma-separated]

#### Tasks:
- [ ] [Task 1] \`Activity: [activity type]\`
- [ ] [Task 2] \`Activity: [activity type]\`
- [ ] [Task 3] \`Activity: [activity type]\`

---

## Guidelines

1. **Titles:** Keep concise and action-oriented
2. **Descriptions:** Focus on WHAT, not HOW
3. **Acceptance Criteria:** Write testable, specific criteria (3-5 per PBI)
4. **Tasks:** Break into developer-actionable items (2-6 per PBI), each with an Activity type
5. **Tags:** Use lowercase, relevant domain terms
6. **Priority:** Default to 2 unless urgency is indicated
`;

export const CSV_FORMAT_INSTRUCTIONS = `
## CSV Output Format

When outputting CSV format for Azure DevOps import, use this structure:

- Use Title 1, Title 2, Title 3 columns to represent hierarchy (User Story → PBI → Task)
- Include Activity column for Tasks
- Separate acceptance criteria with semicolons
- Separate tags with semicolons

Header row:
ID,Work Item Type,Title 1,Title 2,Title 3,Activity,Description,Acceptance Criteria,Effort,Priority,Tags

Example rows:
,User Story,My User Story,,,,"Description here",,,2,"tag1; tag2"
,Product Backlog Item,,My PBI,,,"PBI description","Criteria 1; Criteria 2",5,1,"tag1"
,Task,,,My Task,Development,,,,
`;
