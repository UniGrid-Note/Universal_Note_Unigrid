# Universal Note (UniGrid) — Developer & Contributor Guide

Welcome to the **Universal Note (UniGrid)** engineering team! This document is the single source of truth for all developers working on our cross-platform ecosystem (**Web**, **Android**, and **iOS**).

To maintain high code quality, prevent data leakage, and ensure seamless continuity so that anyone can understand or take over work at any time, **all developers must follow this guide**.

---

## Table of Contents
1. [Core Golden Rules](#1-core-golden-rules)
2. [Visual Workflow Flowchart](#2-visual-workflow-flowchart)
3. [Initial Setup: Forking & Cloning](#3-initial-setup-forking--cloning)
4. [Configuring Upstream Sync](#4-configuring-upstream-sync)
5. [Branching Workflow](#5-branching-workflow)
6. [Commit Message Standards (Conventional Commits)](#6-commit-message-standards-conventional-commits)
7. [Opening a Pull Request (PR)](#7-opening-a-pull-request-pr)
8. [Code Review & Merging Process](#8-code-review--merging-process)
9. [Code Continuity & Knowledge Sharing](#9-code-continuity--knowledge-sharing)
10. [Troubleshooting & Git FAQs](#10-troubleshooting--git-faqs)

---

## 1. Core Golden Rules

> [!IMPORTANT]
> 1. **Never push directly to `main`**: All code enters production via a reviewed and approved **Pull Request (PR)**.
> 2. **Never commit secrets**: API keys, database credentials, and service tokens must NEVER be committed to Git. Always use `.env` (and document variables in `.env.example`).
> 3. **Push progress daily**: Never keep unfinished code exclusively on your local machine. Push to your branch and open a **Draft PR** at the end of your day.
> 4. **No undocumented black boxes**: If you write complex logic (e.g., DRM screen protection, offline sync algorithms), document *why* and *how* it works inline.

---

## 2. Visual Workflow Flowchart

Below is the complete lifecycle of how code travels from your computer into the production `main` branch:

```mermaid
flowchart TD
    subgraph GitHubOrg["1. GitHub Organization (UniGrid-Note)"]
        MAIN["Main Repository<br/><b>Universal_Note_Unigrid:main</b><br/><i>(Production / Protected)</i>"]
    end

    subgraph DevFork["2. Developer's Private Fork"]
        FORK["Personal Fork<br/><b>your-username/Universal_Note_Unigrid</b><br/><i>(100% Private)</i>"]
    end

    subgraph LocalMachine["3. Developer's Local Machine"]
        CLONE["1. Clone Fork Locally<br/><code>git clone ...</code>"]
        SYNC["2. Sync Upstream Main<br/><code>git pull upstream main</code>"]
        BRANCH["3. Create Feature Branch<br/><code>git checkout -b feat/my-feature</code>"]
        CODE["4. Develop, Test & Verify Locally"]
        COMMIT["5. Commit Changes<br/><code>git commit -m 'feat(...): ...'</code>"]
        PUSH["6. Push Branch to Fork<br/><code>git push origin feat/my-feature</code>"]
    end

    subgraph ReviewProcess["4. Code Review & Production Merge"]
        PR["7. Open Pull Request on GitHub<br/><i>(Target: UniGrid-Note:main)</i>"]
        REVIEW{"8. Tech Lead Review<br/>(Mridul)"}
        FIX["9. Developer pushes requested fixes"]
        MERGE["10. Approved & Merged into main!"]
    end

    MAIN -->|Developer clicks 'Fork'| FORK
    FORK -->|git clone| CLONE
    CLONE --> SYNC
    SYNC --> BRANCH
    BRANCH --> CODE
    CODE --> COMMIT
    COMMIT --> PUSH
    PUSH -->|Pushed to your fork| FORK
    FORK -->|Contribute -> Open PR| PR
    PR --> REVIEW
    REVIEW -- "Changes Requested" --> FIX
    FIX -->|Auto updates PR| PR
    REVIEW -- "Approved" --> MERGE
    MERGE -->|Live in Production| MAIN
```

---

## 3. Initial Setup: Forking & Cloning

Our repository uses the **Fork & Pull Request** workflow to guarantee maximum safety and isolate development from production.

### Step 1: Fork the Repository
1. Navigate to the main private repository:  
   `https://github.com/UniGrid-Note/Universal_Note_Unigrid`
2. Click the **Fork** button (top-right corner).
3. Select your personal GitHub account as the destination.
4. *Note:* Your fork remains strictly **private**. Nobody outside the organization can see it.

### Step 2: Clone Your Fork Locally
Open your terminal and clone your personal fork:
```bash
git clone https://github.com/<your-username>/Universal_Note_Unigrid.git
cd Universal_Note_Unigrid
```

---

## 4. Configuring Upstream Sync

To ensure your local workspace stays updated with changes merged into the main organization repository, configure an `upstream` remote:

```bash
# Add the main organization repository as "upstream"
git remote add upstream https://github.com/UniGrid-Note/Universal_Note_Unigrid.git

# Verify your remotes
git remote -v
```
You should see:
- `origin` pointing to your personal fork (`<your-username>/Universal_Note_Unigrid`)
- `upstream` pointing to the organization repo (`UniGrid-Note/Universal_Note_Unigrid`)

### How to update your fork before starting new work:
Always sync your local `main` branch before creating a new feature branch:
```bash
git checkout main
git pull upstream main
git push origin main
```

---

## 5. Branching Workflow

Every feature, bug fix, or documentation update must be developed in its own isolated branch.

### Create a Feature Branch
```bash
# Ensure you are on the latest main
git checkout main
git pull upstream main

# Create and switch to your new branch
git checkout -b <type>/<short-description>
```

### Branch Naming Conventions
Use clear, lowercase branch names with a designated prefix:

| Prefix | Usage | Example |
| :--- | :--- | :--- |
| `feat/` | New features | `feat/in-app-highlighter`, `feat/google-auth` |
| `fix/` | Bug fixes | `fix/drm-screenshot-leak`, `fix/token-refresh` |
| `refactor/` | Code cleanup / restructuring | `refactor/database-query-optimizer` |
| `perf/` | Performance enhancements | `perf/render-lazy-loading` |
| `docs/` | Documentation changes | `docs/api-endpoints-guide` |

---

## 6. Commit Message Standards (Conventional Commits)

We follow the **Conventional Commits** specification. Clear commit messages make debugging and auditing straightforward.

### Format:
```
<type>(<scope>): <concise description in present tense>

[optional detailed body explaining WHY the change was made]
```

### Allowed Types:
- `feat`: A new user-facing feature
- `fix`: A bug fix
- `refactor`: Code change that neither fixes a bug nor adds a feature
- `perf`: Code change that improves performance
- `docs`: Documentation only changes
- `chore`: Build tasks, package updates, configuration changes

### Examples:
- `feat(viewer): implement text highlighting and pen canvas on mobile`
- `fix(drm): block background app preview caching on iOS/Android`
- `refactor(auth): migrate manual signup password hashing to argon2`
- `docs(readme): update system architecture diagram and frame descriptions`

---

## 7. Opening a Pull Request (PR)

Once your code is written and verified locally:

### Step 1: Push Your Branch to Your Fork
```bash
git push -u origin <type>/<short-description>
```

### Step 2: Open the Pull Request on GitHub
1. Open `https://github.com/UniGrid-Note/Universal_Note_Unigrid` in your browser.
2. You will see a banner: **"Compare & pull request"**. Click it (or go to the **Pull requests** tab $\rightarrow$ **New pull request**).
3. Ensure the base repository is `UniGrid-Note/Universal_Note_Unigrid` on branch `main`, and the head repository is your fork on your feature branch.
4. Fill out the **Pull Request Template** completely:
   - **Summary of Changes**: What does this PR do?
   - **Type of Change**: Feature, bugfix, or refactor?
   - **Related Issue**: e.g., `Closes #15`
   - **Testing Checklist**: How was this tested on Web, Android, or iOS?
5. Click **Create pull request** (or **Create draft pull request** if still in progress).

---

## 8. Code Review & Merging Process

1. **Review Requirement**: Every PR must be reviewed by the Tech Lead or a designated peer reviewer before merging.
2. **Addressing Feedback**:
   - If a reviewer leaves comments or requests changes, make the edits on your local branch.
   - Commit and push them:
     ```bash
     git add .
     git commit -m "fix(viewer): resolve stroke smoothing feedback"
     git push origin <your-branch-name>
     ```
   - The Pull Request will automatically update with your new commits.
3. **Merging**:
   - Once all discussions are resolved and the PR is approved, the **Tech Lead** will merge the branch into `main`.
   - Never merge your own PR unless explicitly delegated by the Lead.

---

## 9. Code Continuity & Knowledge Sharing

### What Happens If You Leave the Project?
To ensure your team members can immediately take over your work without confusion:

1. **Self-Documenting Code**:
   - Write clear function and class docstrings explaining parameters, returns, and purpose.
   - Avoid cryptic variable names (e.g., use `questionPaperId` instead of `qp_id_temp`).
2. **Zero Hidden State**:
   - If a new environment variable is introduced, immediately add a mock entry to `.env.example`.
3. **End-of-Day Push (No Lost Work)**:
   - Always push your work before ending your work session. If you get sick or have an emergency, another developer can pull your branch and continue uninterrupted.

---

## 10. Troubleshooting & Git FAQs

### Q1: My PR has merge conflicts with `main`. How do I resolve it?
Sync your local branch with upstream `main` and resolve conflicts locally:
```bash
git checkout <your-branch-name>
git fetch upstream
git merge upstream/main
```
Open the conflicted files, resolve the conflicting blocks, save them, then:
```bash
git add .
git commit -m "chore: resolve merge conflicts with upstream main"
git push origin <your-branch-name>
```

### Q2: I accidentally committed to local `main` instead of a feature branch.
Don't panic! Create a branch from your current work, then reset your local `main`:
```bash
# Save your work to a new branch
git branch feat/my-saved-work

# Reset your local main to match upstream main
git checkout main
git reset --hard upstream/main

# Switch to your feature branch and continue
git checkout feat/my-saved-work
```

---

*Thank you for contributing to Universal Note (UniGrid)! If you have any questions, reach out to the Tech Lead or contact support at `support.unigrid@gmail.com`.*
