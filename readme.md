# SkillGraph

SkillGraph is a graph-based developer skill exploration and career
planning application built for the Wexa technical assignment.

The application models developers, skills, technologies, projects, and
career learning relationships in a graph database. It provides an
interactive graph explorer, project exploration, developer skill
information, career gap analysis, and multi-hop learning paths.

## Live Demo

**Frontend:** https://skillgraph-wexa-frontend.vercel.app/

---

## 1. Problem

Developers can have many skills and projects, but understanding how
those skills connect to other technologies and career requirements is
difficult when the information is represented as isolated lists.

SkillGraph solves this by representing the information as a connected
graph.

For example:

```text
Developer
   |
   +-- HAS_SKILL --> JavaScript
   |
   +-- HAS_SKILL --> React
   |
   +-- HAS_SKILL --> Node.js
   |
   +-- BUILT --> E-Commerce Platform
```

The graph can then be traversed to answer questions such as:

- What skills does a developer have?
- What projects did the developer build?
- What skills and technologies does a project use?
- What skills are missing for a target role?
- What is a possible path from an existing skill to a missing skill?
- How many graph hops are required to reach a target skill?

---

# 2. Why a Graph Database?

SkillGraph is relationship-heavy, making a graph database a natural fit.

A relational implementation could store developers, skills, projects,
and technologies in separate tables. However, answering multi-hop
questions would require several joins and additional application logic.

With a graph database, the relationships are first-class data.

For example:

```text
JavaScript
    |
    v
  React
    |
    v
 Node.js
    |
    v
 Express
    |
    v
PostgreSQL
    |
    v
 Docker
```

The learning-path feature can traverse this graph and calculate the
number of hops between a starting skill and a target skill.

This makes graph traversal useful for:

- Skill relationship exploration
- Career gap analysis
- Learning paths
- Project-to-skill relationships
- Developer-to-project relationships
- Multi-hop traversal

---

# 3. Architecture

```text
┌──────────────────────────────┐
│          Frontend            │
│                              │
│ React + TypeScript + Vite    │
│ Tailwind CSS                 │
│ React Router                 │
│ Axios                        │
│ React Flow + Dagre           │
└──────────────┬───────────────┘
               │
               │ REST API
               ▼
┌──────────────────────────────┐
│           Backend            │
│                              │
│ Node.js + Express + TS       │
│                              │
│ Routes                       │
│    ↓                         │
│ Controllers                  │
│    ↓                         │
│ Services                     │
│    ↓                         │
│ Cypher Queries               │
└──────────────┬───────────────┘
               │
               │
               ▼
┌──────────────────────────────┐
│          CognoDB             │
│       Graph Database         │
└──────────────────────────────┘
```

The backend is intentionally separated into routes, controllers,
services, and query definitions.

---

# 4. Technology Stack

## Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- React Flow
- Dagre
- Lucide React

## Backend

- Node.js
- Express
- TypeScript
- REST API
- Cypher queries

## Database

- CognoDB
- Graph model
- Cypher

## Deployment

- Vercel for the frontend
- Separately deployed backend
- CognoDB for graph storage

---

# 5. Database Graph Model

The application uses the following main node types.

## Nodes

Node Example Main properties

---

Developer Alex `id`, `name`
Skill React `id`, `name`, `category`
Technology Express `id`, `name`
Project E-Commerce Platform `id`, `name`, `description`
Job Role Full Stack Developer `id`, `name`

## Relationships

---

Relationship From To Purpose

---

`HAS_SKILL` Developer Skill Represents a
developer's skill

`BUILT` Developer Project Represents a
project built by
a developer

`USES_SKILL` Project Skill Represents a
skill used by a
project

`USES_TECH` Project Technology Represents a
technology used
by a project

`RELATED_TO` Skill Skill Represents
related skills

`PREREQUISITE_FOR` Skill Skill Represents a
prerequisite
relationship

`USED_WITH` Technology Technology Represents
technologies used
together

---

> The README documents relationships that are part of the application's
> graph model. The exact relationship set should match the final
> database schema.

---

# 6. Graph Schema

```mermaid
graph LR

    Developer["Developer"]

    Skill["Skill"]

    Technology["Technology"]

    Project["Project"]

    JobRole["Job Role"]

    Developer -->|HAS_SKILL| Skill

    Developer -->|BUILT| Project

    Project -->|USES_SKILL| Skill

    Project -->|USES_TECH| Technology

    Skill -->|RELATED_TO| Skill

    Skill -->|PREREQUISITE_FOR| Skill

    Technology -->|USED_WITH| Technology
```

---

# 7. Example Graph Data

The current demo developer is:

```text
Developer
└── Alex
```

## Developer skills

```text
Alex
 ├── HAS_SKILL → JavaScript
 ├── HAS_SKILL → React
 ├── HAS_SKILL → Node.js
 └── HAS_SKILL → MongoDB
```

## Developer projects

```text
Alex
 ├── BUILT → E-Commerce Platform
 ├── BUILT → Task Management App
 └── BUILT → Real-Time Chat App
```

## E-Commerce Platform

```text
E-Commerce Platform
 ├── USES_SKILL → React
 ├── USES_SKILL → Node.js
 ├── USES_SKILL → MongoDB
 │
 ├── USES_TECH → React
 ├── USES_TECH → Node.js
 ├── USES_TECH → Express
 └── USES_TECH → MongoDB
```

---

# 8. Example Data

## Developer

ID Name

---

`dev-001` Alex

## Skills

ID Name Category

---

`javascript` JavaScript Programming
`react` React Frontend
`nodejs` Node.js Backend
`mongodb` MongoDB Database

## Projects

---

ID Name Description

---

`ecommerce` E-Commerce Platform Full-stack online
shopping platform

`task-manager` Task Management App Application for
managing projects and
tasks

`chat-app` Real-Time Chat App Real-time messaging
application

---

---

# 9. Actual CognoDB Graph

The database can be inspected directly in the CognoDB graph interface.

A useful graph query for visual inspection is:

```cypher
MATCH (n)-[r]->(m)
RETURN n, r, m
LIMIT 100
```

Take a screenshot of the actual CognoDB graph and place it in the
repository, for example:

```text
docs/
└── database-graph.png
```

Then add:

```md
![CognoDB Graph](docs/database-graph.png)
```

This screenshot should show the actual nodes and relationships stored in
the database.

---

# 10. Main Graph Queries

## Get developer skills

```cypher
MATCH (d:Developer {id: $developerId})
MATCH (d)-[:HAS_SKILL]->(s:Skill)
RETURN DISTINCT
  s.id AS id,
  s.name AS name,
  s.category AS category
```

This retrieves the skills associated with a developer.

---

## Get developer projects

```cypher
MATCH (d:Developer {id: $developerId})
MATCH (d)-[:BUILT]->(p:Project)
RETURN DISTINCT
  p.id AS id,
  p.name AS name,
  p.description AS description
```

This retrieves projects built by the developer.

---

## Get a skill

```cypher
MATCH (s:Skill {id: $skillId})
RETURN
  s.id AS id,
  s.name AS name,
  s.category AS category
```

---

## Get project information

A project can be traversed to retrieve its skills and technologies:

```text
Project
   |
   +-- USES_SKILL --> Skill
   |
   +-- USES_TECH  --> Technology
```

This is used by Project Explorer and project detail views.

---

# 11. Multi-Hop Learning Path

One of the main graph features is finding a path between a starting
skill and a target skill.

For example:

```text
Node.js
   |
   v
Express
   |
   v
PostgreSQL
   |
   v
Docker
```

The path contains three hops from Node.js to Docker.

A variable-length traversal can be used to discover paths:

```cypher
MATCH path =
  (start:Skill {id: $startSkill})
  -[:PREREQUISITE_FOR|RELATED_TO*1..5]->
  (target:Skill {id: $targetSkill})
RETURN
  start.name AS startingSkill,
  target.name AS targetSkill,
  [node IN nodes(path) | node.name] AS path,
  length(path) AS hops
ORDER BY hops
LIMIT 1
```

The exact relationship types should match the final graph model used by
the backend.

The returned result is converted into a learning path for the frontend.

Example response:

```json
{
  "target": {
    "id": "docker",
    "name": "Docker",
    "category": "DevOps"
  },
  "start": {
    "id": "nodejs",
    "name": "Node.js"
  },
  "path": [
    {
      "id": "nodejs",
      "name": "Node.js",
      "category": "Backend"
    },
    {
      "id": "express",
      "name": "Express",
      "category": "Backend"
    },
    {
      "id": "postgresql",
      "name": "PostgreSQL",
      "category": "Database"
    },
    {
      "id": "docker",
      "name": "Docker",
      "category": "DevOps"
    }
  ],
  "hops": 3
}
```

---

# 12. Career Gap Analysis

SkillGraph compares a developer's current skills with the skills
associated with a target career role.

Example:

```text
Current Skills

JavaScript
React
Node.js
MongoDB
```

Potential missing skills:

```text
Express
PostgreSQL
Docker
```

The graph is then used to find paths from existing skills to missing
skills.

Example:

```text
Node.js
   ↓
Express
   ↓
PostgreSQL
   ↓
Docker
```

This produces a recommended learning sequence instead of simply
returning an unordered list of missing skills.

---

# 13. Frontend Features

## Dashboard

The dashboard displays:

- Developer information
- Current skill count
- Project count
- Target role
- Current skills
- Developer projects

## Skill Explorer

The Skill Explorer provides an interactive graph using React Flow.

Features include:

- Skill selection
- Graph visualization
- Dagre automatic layout
- Relationship labels
- Animated prerequisite relationships
- Different relationship styles
- Node selection
- Skill detail panel
- Zoom and pan
- Mini map
- Background grid

## Project Explorer

Project Explorer displays projects associated with the developer.

Each project includes:

- Name
- Description
- Project ID

## Career Explorer

Career Explorer provides:

- Target role
- Current skills
- Missing skills
- Learning paths
- Multi-hop graph traversal results

---

# 14. Frontend Structure

```text
frontend/
└── src/
    ├── components/
    │   ├── GraphNode.tsx
    │   └── SkillGraph.tsx
    │
    ├── pages/
    │   ├── Dashboard.tsx
    │   ├── SkillExplorer.tsx
    │   ├── ProjectExplorer.tsx
    │   └── CareerExplorer.tsx
    │
    ├── services/
    │   ├── developer.service.ts
    │   ├── graph.service.ts
    │   └── project.service.ts
    │
    ├── utils/
    │   └── graphLayout.ts
    │
    ├── types/
    │   └── index.ts
    │
    ├── App.tsx
    └── main.tsx
```

---

# 15. Backend Structure

```text
backend/
└── src/
    ├── config/
    ├── controllers/
    ├── routes/
    ├── services/
    ├── queries/
    └── app.ts
```

The request flow is:

```text
HTTP Request
     ↓
Route
     ↓
Controller
     ↓
Service
     ↓
Cypher Query
     ↓
CognoDB
     ↓
Service
     ↓
Controller
     ↓
JSON Response
```

This separation keeps HTTP handling, business logic, and database
queries independent.

---

# 16. API Examples

The backend exposes REST endpoints for the frontend.

Examples include:

```text
GET /api/developers/:developerId/skills

GET /api/developers/:developerId/projects

GET /api/developers/:developerId/profile

GET /api/skills/:skillId

GET /api/skills/:skillId/graph

GET /api/projects/:projectId

GET /api/career/:developerId/:roleId/gaps
```

Use the exact route names from the final backend implementation if they
differ from these examples.

---

# 17. Environment Variables

Sensitive values are not stored in source code.

## Frontend

Example:

```env
VITE_API_URL=http://localhost:5000/api
```

For production, configure the deployed backend URL through Vercel
environment variables.

## Backend

Example:

```env
PORT=5000

COGNODB_URI=your_database_uri
COGNODB_USERNAME=your_username
COGNODB_PASSWORD=your_password
```

Do not commit `.env` files or database credentials.

---

# 18. Running Locally

## Clone

```bash
git clone <repository-url>
cd <repository-name>
```

## Backend

```bash
cd backend
npm install
npm run dev
```

Configure the backend `.env` file before starting the server.

## Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Configure:

```env
VITE_API_URL=http://localhost:5000/api
```

The Vite frontend normally runs at:

```text
http://localhost:5173
```

The backend normally runs at:

```text
http://localhost:5000
```

Adjust the ports to match the project configuration.

---

# 19. Error and Loading States

The frontend handles:

- Loading states
- Empty states
- API errors
- Graph loading failures
- Missing project data
- Missing skill data

Examples:

```text
Loading graph...

Unable to load graph.

No projects found.

No skill relationships found.
```

A production deployment should also configure CORS so that the backend
accepts requests from the deployed frontend origin.

---

# 20. Graph Visualization Design

React Flow is used because the primary purpose of SkillGraph is to make
graph relationships easy to explore visually.

Dagre is used to calculate node positions automatically.

The graph differentiates relationships visually:

```text
RELATED_TO
──────────────

USED_WITH
- - - - - - -

PREREQUISITE_FOR
════════════════
```

Nodes use composite React Flow IDs where necessary.

For example:

```text
Skill-react
Technology-react
```

This prevents collisions when a Skill and Technology have the same ID.

---

# 21. Seed Data

The project should include a reproducible seed process for the graph
database.

Recommended structure:

```text
backend/
├── src/
└── scripts/
    └── seed.ts
```

Example command:

```bash
npm run seed
```

The seed process should create the demo developer, skills, projects,
technologies, roles, and graph relationships required by the
application.

---

# 22. Deployment

The frontend is deployed on Vercel:

**https://skillgraph-wexa-frontend.vercel.app/**

The production frontend communicates with the deployed backend through
the configured `VITE_API_URL`.

Before deployment, verify:

- Frontend environment variables
- Backend environment variables
- CORS configuration
- Database connectivity
- All API endpoints
- Graph queries
- Production error handling

---

# 23. Demo Flow

A recommended product demonstration:

```text
1. Open Dashboard
        ↓
2. Show developer skills
        ↓
3. Show projects
        ↓
4. Open Skill Explorer
        ↓
5. Select React
        ↓
6. Explore graph relationships
        ↓
7. Click a graph node
        ↓
8. Open Project Explorer
        ↓
9. Inspect a project
        ↓
10. Open Career Explorer
        ↓
11. Show missing skills
        ↓
12. Show multi-hop learning path
```

The most important technical point to explain during the demo is how the
graph database enables multi-hop traversal for learning-path generation.

---

# 24. Security

Sensitive configuration must be supplied through environment variables.

Never commit:

```text
.env
database passwords
API keys
private credentials
```

Production deployment should use:

- Environment variables
- Restricted CORS
- Secure database credentials
- Appropriate HTTP error handling

---

# 25. Future Improvements

Possible future improvements include:

- Authentication
- Multiple developer profiles
- Skill progress tracking
- Learning completion tracking
- More sophisticated learning-path scoring
- Skill recommendations based on project history
- Graph search
- Role comparison
- Exportable career reports
- Additional graph relationship types

These are outside the core assignment scope and can be added later.

---

# 26. Conclusion

SkillGraph demonstrates how a graph database can be used for a practical
developer career and skill-management problem.

Instead of treating skills, projects, technologies, and career
requirements as isolated records, SkillGraph connects them and uses
graph traversal to discover meaningful relationships.

The core workflow is:

```text
Developer
    ↓
Current Skills
    ↓
Skill Graph
    ↓
Career Gap
    ↓
Graph Traversal
    ↓
Learning Path
```

This relationship-driven model is the central design decision behind the
application.
