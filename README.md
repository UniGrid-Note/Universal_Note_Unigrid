# Universal Note (UniGrid)

<p align="center">
  <a href="mailto:support.unigrid@gmail.com" title="support.unigrid@gmail.com"><img src="./assets/icons/mail.svg" width="34" height="34" alt="Email"></a>&nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://www.facebook.com/app.unigrid/" title="Facebook"><img src="./assets/icons/facebook.svg" width="34" height="34" alt="Facebook"></a>&nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://www.instagram.com/unigrid.app/" title="Instagram"><img src="./assets/icons/instagram.svg" width="34" height="34" alt="Instagram"></a>&nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://www.linkedin.com/company/unigrid-app/" title="LinkedIn"><img src="./assets/icons/linkedin.svg" width="34" height="34" alt="LinkedIn"></a>
</p>

---

## About The Project

**Universal Note (UniGrid)** is an academic note-sharing and collaborative study platform. Designed as a unified, cross-platform ecosystem (**Web**, **Android**, and **iOS**), it enables students and educators across the country to seamlessly share, read, and interact with academic notes and past exam question papers while upholding state-of-the-art DRM and content-protection standards.

Users create profiles quickly via **Google Sign-In** or **Manual Registration**, publish study notes and question archives for the community, and access high-quality resources. While notes and question papers can be downloaded for **secure in-app offline reading**, they are strictly enclosed to prevent unauthorized local storage downloads, external distribution, or printing.

---

## Key Pillars & Features

### 1. Seamless Cross-Platform Ecosystem
- **Simultaneous Multi-Platform Support**: Unified experience across **Website**, **Android App**, and **iOS App**.
- **Real-Time Cross-Linking**: Synchronized reading states, bookmarks, and annotations across all user devices.

### 2. Profile & Flexible Authentication
- **One-Tap Google Auth**: Instant profile setup and onboarding.
- **Manual Registration**: Full email/password registration with multi-step verification.
- **Creator Profiles**: Showcase published notes, track total contributions, and view reader engagement.

### 3. Creator Analytics & Engagement Tracking
- **Live View Counts**: Real-time visibility into how many students are reading each note.
- **In-App Download Metrics**: Tracks how many users have saved notes for offline study.
- **Engagement Insights**: Helps contributors understand which topics and notes provide the highest value.

### 4. Dedicated Reading & Annotation Workspace
- **Distraction-Free Reader**: Optimized for focus with water-like intuitive navigation ("পানির মতো সহজ").
- **Interactive Annotation Tools**:
  - **Smart Highlighter**: Color-coded text highlighting for rapid revision.
  - **Pen & Handwriting Tool**: Freehand handwriting, margin notes, and sketch diagrams directly on pages.
- **Encrypted In-App Offline Reading**: Download notes securely inside the app for reading without an internet connection.

### 5. Strict DRM & Zero-Leakage Content Protection
- **No External Device Downloads**: Users cannot save or export raw note files to external phone storage or galleries.
- **Non-Sharable & Device-Bound**: Content remains strictly enclosed within the app container.
- **Anti-Print & Anti-Leak**: Hardware-accelerated screenshot/screen-recording prevention and disabled printing.

### 6. Three Distinct Academic Frames & Question Analysis
Organized into three dedicated, specialized frames for streamlined navigation, with comprehensive question banks to help students analyze exam trends and recurring topics:
- **School Frame**:
  - Foundational syllabus notes and board exam preparation packs.
  - School and board past exam question papers for pattern and difficulty analysis.
- **College Frame**:
  - Higher secondary curriculum, practical notes, and university admission preparation.
  - Previous years' college test papers, board questions, and admission test archives.
- **University Frame**:
  - **Public Universities**: Department-wise, semester-wise lecture notes, slides, and past semester final/midterm questions across all academic departments.
  - **Private Universities**: Custom course choice, advising roadmaps, syllabus modules, and course-specific question banks.
  - **Question Pattern Analysis**: Organized by department, course code, and year so students can perform in-depth analysis of syllabus weightage, recurring topics, and exam patterns.

### 7. Powerful Admin Dashboard
- **Comprehensive App Oversight**: Real-time analytics covering active users, total uploads, and engagement.
- **Top Content Metrics**: Instant identification of highest-viewed and most-downloaded notes and question papers.
- **Frame-Wise Analytics**: Granular monitoring split across School, College, and University tiers.
- **Content Moderation & Quality Assurance**: Tools to verify, categorize, and curate academic sets and question banks.

---

## System Architecture

```
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│                                   Universal Note UniGrid                                    │
│                          Cross-Linked Multi-Platform Client Suite                           │
│                                                                                             │
│     ┌──────────────────────┐    ┌──────────────────────┐    ┌──────────────────────┐        │
│     │       Web App        │    │     Android App      │    │       iOS App        │        │
│     └──────────┬───────────┘    └──────────┬───────────┘    └──────────┬───────────┘        │
│                └───────────────────────────┼───────────────────────────┘                    │
│                                            │                                                │
│   ┌────────────────────────────────────────┴────────────────────────────────────────────┐   │
│   │                         Interactive Study & Security Engine                         │   │
│   │                                                                                     │   │
│   │  ┌───────────────────────┐  ┌─────────────────────────┐  ┌───────────────────────┐  │   │
│   │  │   Annotation Suite    │  │ Student Question Hub    │  │   DRM In-App Vault    │  │   │
│   │  │ (Highlight & Pen/Write│  │ (Pattern Trends, Dept   │  │ (Encrypted Offline    │  │   │
│   │  │  Interactive Reading) │  │  Breakdowns & Analyses) │  │  Zero Device Export)  │  │   │
│   │  └───────────────────────┘  └─────────────────────────┘  └───────────────────────┘  │   │
│   └─────────────────────────────────────────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────▲──────────────────────────────────────────────┘
                                               │
                                [Sync / REST & WebSocket APIs]
                                               │
┌──────────────────────────────────────────────▼──────────────────────────────────────────────┐
│                                      Backend Services                                       │
│                                                                                             │
│   ┌───────────────────────────┐ ┌───────────────────────────┐ ┌─────────────────────────┐  │
│   │   Auth & Profile Engine   │ │ Creator & App Analytics   │ │     Admin Dashboard     │  │
│   │   (Google Sign-In /       │ │ (Real-Time View Counters, │ │ (Highest-Viewed Notes,  │  │
│   │    Manual Registration)   │ │  In-App Download Tracking)│ │  Usage Metrics & QA)    │  │
│   └───────────────────────────┘ └───────────────────────────┘ └─────────────────────────┘  │
│                                                                                             │
│   ┌─────────────────────────────────────────────────────────────────────────────────────┐   │
│   │               Question Pattern & Department-Wise Analysis Engine                    │   │
│   │   • Recurring Question & Trend Detection     • Topic Weightage & Frequency Heatmap  │   │
│   │   • Semester Exam Archives by Course Code    • Admission & Board Exam Benchmarking  │   │
│   └─────────────────────────────────────────────────────────────────────────────────────┘   │
│                                                                                             │
│   ┌─────────────────────────────────────────────────────────────────────────────────────┐   │
│   │                              Multi-Tier Academic Frames                             │   │
│   │                                                                                     │   │
│   │   [ School Frame ]             [ College Frame ]           [ University Frame ]     │   │
│   │   • Class 1-10 Syllabi         • HSC Notes & Practical     • All Departments (CSE,  │   │
│   │   • Board Question Papers      • College Test Question     │   EEE, Textile, BBA...)│   │
│   │   • Foundational Question      │   Papers & Model Tests    • Semester Mid/Final Qs  │   │
│   │     Analysis                   • Admission Question Bank   • Course Code Taxonomy   │   │
│   └─────────────────────────────────────────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────▲──────────────────────────────────────────────┘
                                               │
┌──────────────────────────────────────────────▼──────────────────────────────────────────────┐
│                                High-Capacity Storage Layer                                  │
│                                                                                             │
│   ┌───────────────────────────────────────────┐   ┌─────────────────────────────────────┐   │
│   │        Scalable Metadata Database         │   │       Encrypted Object Store        │   │
│   │   (Users, Notes, Question Archives,       │   │   (DRM Document & Protected         │   │
│   │    Department Taxonomies, Analytics)      │   │    Question Paper Blobs)            │   │
│   └───────────────────────────────────────────┘   └─────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────────────────────┘
```

### Data & Analysis Flowchart

```mermaid
graph TD
    subgraph Clients["Universal Note UniGrid (Client Platforms)"]
        WEB["Web App"]
        AND["Android App"]
        IOS["iOS App"]
        
        subgraph ClientEngines["In-App Study & Security Engine"]
            READ["Interactive Reader<br/>(Highlight & Pen/Write Tools)"]
            ANALYZE["Student Question Analysis Hub<br/>(Dept Breakdown & Pattern Trends)"]
            OFFLINE["DRM Encrypted Vault<br/>(In-App Offline Reading / No Phone Export)"]
        end
    end

    subgraph Backend["Backend Services & Cloud Infrastructure"]
        AUTH["Auth & Profiles<br/>(Google & Manual)"]
        STATS["Creator Analytics<br/>(Live Views & Downloads)"]
        ADMIN["Admin Dashboard<br/>(Highest-Viewed Notes & App Stats)"]
        
        subgraph QuestionEngine["Question & Department Analysis Engine"]
            DEPT_MAP["University Depts<br/>(CSE, EEE, Textile, BBA, etc.)"]
            BOARD_MAP["School & College Boards<br/>(SSC, HSC & Admissions)"]
            TREND["Trend & Frequency Analyzer<br/>(Recurring Question Detector)"]
        end

        subgraph Frames["Multi-Tier Academic Frames"]
            SCH["School Frame"]
            COL["College Frame"]
            UNI["University Frame"]
        end
    end

    subgraph Storage["High-Capacity Storage Layer"]
        DB[("Scalable Metadata Database<br/>(Users, Notes, Questions, Analytics)")]
        BLOB[("Encrypted Object Store<br/>(Protected Note & Question Paper Blobs)")]
    end

    WEB & AND & IOS --> ClientEngines
    ClientEngines <-->|Encrypted REST & WebSocket APIs| Backend
    AUTH & STATS & ADMIN & QuestionEngine & Frames --> Storage
```

---

## Project Team

| Domain | Team Members |
| :--- | :--- |
| **Product & Coordination** | Tamim, Mazria Binte Hasan |
| **Frontend & UI/UX** | Nazmul, Arif, Shefa |
| **Backend & Database Architecture** | Mridul, Arif, Nazmul |

---

## UniGrid Ecosystem & Official Links

- **Main Web App**: [unigrid.netlify.app](https://unigrid.netlify.app/)
- **Information Portal**: [info-unigrid.netlify.app](https://info-unigrid.netlify.app/)
- **Mobile App**: [UniGrid on Google Play Store](https://play.google.com/store/apps/details?id=com.unigrid.app)
- **Official Email**: [support.unigrid@gmail.com](mailto:support.unigrid@gmail.com)
- **Community & Socials**:
  - Facebook: [fb.com/app.unigrid](https://www.facebook.com/app.unigrid/)
  - Instagram: [@unigrid.app](https://www.instagram.com/unigrid.app/)
  - LinkedIn: [linkedin.com/company/unigrid-app](https://www.linkedin.com/company/unigrid-app/)

---

## Implementation Roadmap

- [ ] Repository setup & initial baseline commit
- [ ] Cross-platform client architecture setup (Web, Android, iOS)
- [ ] Authentication engine (Google Sign-In & Manual Email/Password)
- [ ] Specialized Academic Frame structuring (School, College, University)
- [ ] Department-wise question bank ingestion and pattern analysis engine
- [ ] In-App Interactive Reading Workspace (Highlighting, Pen/Drawing, In-app encrypted offline cache)
- [ ] DRM Zero-Leakage boundary (external file extraction & print prevention)
- [ ] Creator real-time analytics (Live View & In-App Download counters)
- [ ] Admin Dashboard (Global statistics, highest-viewed notes/questions, frame metrics)

---

## License
Proprietary & Confidential. All rights reserved by UniGrid.

---

<p align="center">
  <a href="mailto:support.unigrid@gmail.com" title="support.unigrid@gmail.com"><img src="./assets/icons/mail.svg" width="34" height="34" alt="Email"></a>&nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://www.facebook.com/app.unigrid/" title="Facebook"><img src="./assets/icons/facebook.svg" width="34" height="34" alt="Facebook"></a>&nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://www.instagram.com/unigrid.app/" title="Instagram"><img src="./assets/icons/instagram.svg" width="34" height="34" alt="Instagram"></a>&nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://www.linkedin.com/company/unigrid-app/" title="LinkedIn"><img src="./assets/icons/linkedin.svg" width="34" height="34" alt="LinkedIn"></a>
</p>
