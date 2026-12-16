# LINGUA AI

An intelligent multilingual learning academy powered by specialized AI teachers.

## Product vision

LINGUA AI helps learners study languages through personalized learning paths, interactive lessons, pronunciation coaching, grammar and vocabulary practice, real-life conversations, assessments, and adaptive progress tracking.

## Planned stack

- **Frontend:** React, TypeScript, and Vite
- **Authentication:** Clerk
- **Application data:** Supabase with Row Level Security (RLS)
- **AI:** one central orchestration layer with six specialized teaching roles

## Core principles

- Every learner has an individual account and private learning data.
- Authorization is enforced server-side and through database policies.
- Secrets never belong in client-side code or committed files.
- External actions and paid services require explicit approval.
- The first release prioritizes mobile Safari and responsive web access.

## Repository workflow

- `main`: stable production-ready work
- `develop`: integration and ongoing development

Feature branches should be created from `develop` and merged back through reviewed pull requests.

## Project status

Repository foundation only. Application screens, database schema, authentication integration, and AI services have not yet been implemented.
