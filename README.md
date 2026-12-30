<img src="https://raw.githubusercontent.com/AkshitMishra1107/AkshitMishra1107/d24ee7a5615678dfa3a6c49b3465921eac25eae7/assets/portfolio/v4/intro.svg" alt="Akshit Mishra — third-year Computer Science and Business Systems student at Thapar Institute. Data engineering, analytics and product development." width="840">

Third-year B.E. student building reliable data pipelines, analytical tools and software systems for practical business problems.

[LinkedIn](https://www.linkedin.com/in/akshit-mishra-605491326/)

## Technology stack

<img src="https://raw.githubusercontent.com/AkshitMishra1107/AkshitMishra1107/92b9bfce8bb364be05326b48126aa28ca88b923e/assets/portfolio/v4/tech-stack.svg" alt="Rotating spherical gallery of technology badges, including Python, SQL, dbt, DuckDB, AWS, MySQL, Power BI, Qlik Sense, Git and JavaScript." width="840">

- **Languages & databases:** SQL · Python · C · C++ · JavaScript · MySQL · DuckDB · Athena · Firebase Firestore · relational database design
- **Data engineering & governance:** ETL · dbt · data modeling · quality controls · reconciliation · validation · discovery · ingestion · cataloging · data lifecycle · documentation
- **Analytics & BI:** Pandas · NumPy · Matplotlib · scikit-learn · Excel · Qlik Sense · Power BI · DAX · KPI reporting · dashboards · data visualization
- **Cloud, web & automation:** AWS S3 · Glue · Lambda · Athena · EC2 · Parquet · Node.js · Express.js · REST APIs · HTML · CSS · GitHub Actions · CI/CD · Vercel · Railway
- **Practices & tools:** requirements analysis · stakeholder collaboration · testing · documentation · Agile/Scrum · SDLC · UML · Git/GitHub · Postman · Gemini API

## Featured projects

<table>
<tr>
<td width="50%" valign="top">
<a href="https://github.com/AkshitMishra1107/navguard"><img src="https://raw.githubusercontent.com/AkshitMishra1107/AkshitMishra1107/db4e039de651dde5f341cb1e838b81ce960ce126/assets/portfolio/v4/navguard.svg" alt="NAVGuard — 3D validation gates route secure and rejected data packets" width="420"></a>
<p>Data quality and correction-lineage pipeline for synthetic mutual-fund NAV data. Designed <strong>42 quality controls</strong>, replay and correction propagation, with documented validation and lineage.</p>
<p>Compared <strong>15 dbt models</strong> across DuckDB and Athena, verifying matching row counts and NAV totals, with <strong>35 tests passing per engine</strong>.</p>
<p><img src="https://raw.githubusercontent.com/AkshitMishra1107/AkshitMishra1107/e46abaff3191a5c599a7f736993bb607891f8a4e/assets/portfolio/v4/navguard-stack.svg" alt="Python, SQL, dbt, DuckDB, Athena" width="304"></p>
<p><a href="https://github.com/AkshitMishra1107/navguard">Repository</a> · <a href="https://akshitmishra1107.github.io/navguard/">Live catalog</a> · <a href="https://github.com/AkshitMishra1107/navguard/blob/main/docs/implementation-guide.md">Implementation</a></p>
</td>
<td width="50%" valign="top">
<a href="https://github.com/AkshitMishra1107/ecommerce-funnel-analysis"><img src="https://raw.githubusercontent.com/AkshitMishra1107/AkshitMishra1107/6da12692374eb4faa474ca5b39a650e931e52ea0/assets/portfolio/v4/checkout.svg" alt="Checkout Compass — customers progress through checkout and drop away at funnel stages" width="420"></a>
<p>End-to-end e-commerce funnel analysis in Python and DuckDB SQL, profiling <strong>4.3M GA4 sample events</strong> across 92 days. Built an ordered session funnel, device/channel segmentation, and revenue diagnostics.</p>
<p>Identified <strong>2,378 recorded checkout exits (46.4%)</strong> and built a dashboard separating observed revenue from hypothetical recovery scenarios. Documented tracking and sample-data limitations.</p>
<p><img src="https://raw.githubusercontent.com/AkshitMishra1107/AkshitMishra1107/068e7823aece6df0560eb6be3e51eebd514cfd98/assets/portfolio/v4/checkout-stack.svg" alt="Python, DuckDB, SQL, JavaScript, BigQuery" width="365"></p>
<p><a href="https://github.com/AkshitMishra1107/ecommerce-funnel-analysis">Repository</a> · <a href="https://akshitmishra1107.github.io/ecommerce-funnel-analysis/">Dashboard</a></p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://github.com/AkshitMishra1107/os_project_xv6_plus"><img src="https://raw.githubusercontent.com/AkshitMishra1107/AkshitMishra1107/0bd35f19a68effe8a7399fa3d80a3bbb2edaedab/assets/portfolio/v4/xv6.svg" alt="xv6 Plus — dimensional shared memory, parallel thread lanes and debugger" width="420"></a>
<p>Extended the RISC-V xv6 kernel in C as part of a team of three. Prepared shared-address-space memory management and contributed kernel threads and futex-backed synchronization. The team also implemented lazy allocation, copy-on-write fork, FIFO/Clock/Random paging, syscall tracing, signals and an in-guest debugger.</p>
<p>Team validation byte-verified <strong>3,072 pages</strong> under an 8 MiB limit, found zero orphan, duplicate or invalid swap references, and detected all four injected corruption cases.</p>
<p><img src="https://raw.githubusercontent.com/AkshitMishra1107/AkshitMishra1107/5c12a8a4b8086272e8c2b43d170da3e70441687d/assets/portfolio/v4/xv6-stack.svg" alt="C, RISC-V, QEMU" width="167"></p>
<p><a href="https://github.com/AkshitMishra1107/os_project_xv6_plus">Repository</a> · <a href="https://github.com/AkshitMishra1107/os_project_xv6_plus/tree/main/docs/results/validation-upgrade">Validation</a></p>
</td>
<td width="50%" valign="top">
<a href="https://github.com/AkshitMishra1107/Data-Engineering-ETL-Pipeline-Analysis"><img src="https://raw.githubusercontent.com/AkshitMishra1107/AkshitMishra1107/def7b4833fc5ff97525128d71e49015433ddb27b/assets/portfolio/v4/etl.svg" alt="AWS ETL Pipeline — data cubes transform into organized columnar storage" width="420"></a>
<p>Tutorial-based end-to-end AWS cloud ETL pipeline for <strong>120K+ records</strong>, using Glue crawlers and the Data Catalog, S3-triggered Lambda automation for JSON-to-Parquet processing, and Athena reporting.</p>
<p>Implemented row-count reconciliation, deduplicated SQL lookups and data quality checks; resolved a 1.2M-row join inflation and recovered dropped CSV records, resulting in <strong>120,746 verified rows</strong>. Documented the pipeline and checks.</p>
<p><img src="https://raw.githubusercontent.com/AkshitMishra1107/AkshitMishra1107/46b918ac80809976008a56f427061d499c3a7cdf/assets/portfolio/v4/etl-stack.svg" alt="AWS S3, Glue, Lambda, Athena, Python, SQL, Parquet" width="381"></p>
<p><a href="https://github.com/AkshitMishra1107/Data-Engineering-ETL-Pipeline-Analysis">Repository</a></p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://github.com/AkshitMishra1107/Gritfit"><img src="https://raw.githubusercontent.com/AkshitMishra1107/AkshitMishra1107/308a7a822eb026c1d39832b453d6e0f7da91ad04/assets/portfolio/v4/gritfit.svg" alt="Gritfit — 3D commitment check-in calendar with consistency tracking" width="420"></a>
<p>Recovery-first fitness commitment-tracking Android app. Users plan routines and editable workouts, record evidence with photo check-ins, review their follow-through and recover after missed sessions without treating a streak as the goal.</p>
<p>Built optional consent-based SMS accountability, a voice coach, protected rest, contribution calendar, and an earlier FastAPI/SQLite web experience. The native release candidate is documented with test evidence; owner-handset testing remains outstanding.</p>
<p><img src="https://raw.githubusercontent.com/AkshitMishra1107/AkshitMishra1107/414746a0a8c946ced8e8a2067cd84da944f8a8c7/assets/portfolio/v4/gritfit-stack.svg" alt="Android, Gradle, FastAPI, SQLite" width="288"></p>
<p><a href="https://github.com/AkshitMishra1107/Gritfit">Repository</a> · <a href="https://github.com/AkshitMishra1107/Gritfit/blob/main/docs/planning/README.md">Build history</a></p>
</td>
<td width="50%" valign="top">
<a href="https://github.com/AkshitMishra1107/Ecomlytics"><img src="https://raw.githubusercontent.com/AkshitMishra1107/AkshitMishra1107/04cc2244e56d4b6b1c07a1d15aa253719bd4716c/assets/portfolio/v4/ecomlytics.svg" alt="Ecomlytics — 3D analytics dashboard with revenue trend, bars and donut chart" width="420"></a>
<p>Full-stack e-commerce analytics dashboard with a normalized <strong>7-table MySQL database</strong> and integrity constraints. Built <strong>14+ REST APIs</strong> using optimized SQL for revenue trends, product performance, orders and customer analytics.</p>
<p>Created a responsive SQL-driven insights frontend and automated deployment to Vercel with GitHub Actions CI/CD.</p>
<p><img src="https://raw.githubusercontent.com/AkshitMishra1107/AkshitMishra1107/f3bea5b58675faa505c86501de37f9dc05f49089/assets/portfolio/v4/ecomlytics-stack.svg" alt="MySQL, Node.js, Express, JavaScript, GitHub Actions, Vercel" width="309"></p>
<p><a href="https://github.com/AkshitMishra1107/Ecomlytics">Repository</a> · <a href="https://ecomlytics-eight.vercel.app">Live app</a></p>
</td>
</tr>
</table>

## Other projects

### [Smart Temple AWS](https://github.com/AkshitMishra1107/smart-temple-aws)

Serverless booking and admission prototype for temples, designed to make demand and expected arrivals more predictable. Devotees can reserve General Darshan or a scheduled Aarti for a group, receive a QR pass, and choose a quieter available time slot when capacity is constrained. Staff manage reservations, walk-in quotas, entry validation and schedules. The backend enforces capacity in people and prevents duplicate admission from used or cancelled passes.

<img src="https://raw.githubusercontent.com/AkshitMishra1107/AkshitMishra1107/255a1667deca658dba43f27ca9c5b9da8c936756/assets/portfolio/v4/smart-temple-stack.svg" alt="Python, AWS Lambda, API Gateway, AWS SAM, Vite" width="399">

### [FoodBridge](https://github.com/AkshitMishra1107/FoodBridge)

Full-stack food redistribution prototype connecting restaurants, NGOs and volunteers. It supports role-based donor listings, NGO requests, volunteer dispatch and a two-sided approval workflow for food allocations. An explainable priority engine considers expiry urgency, receiving capacity, location fit, storage and volunteer feasibility to rank potential matches for human approval.

<img src="https://raw.githubusercontent.com/AkshitMishra1107/AkshitMishra1107/74dbd6e8ea1274ad549bd53b93be532bf79d18c3/assets/portfolio/v4/foodbridge-stack.svg" alt="Node.js, REST APIs, JSON, SMTP" width="275">

### [Mindful Miles](https://github.com/AkshitMishra1107/Mindful-Miles)

Built during a 24-hour hackathon, this wellness-oriented travel discovery prototype helps users explore city experiences, find points of interest and assemble a personal itinerary. Delivered a working prototype within 24 hours and placed among the top submissions. It uses OpenStreetMap data for discovery, links locations to Google Maps, and supports optional image enrichment and Gemini-powered chat.

<img src="https://raw.githubusercontent.com/AkshitMishra1107/AkshitMishra1107/958d280e72e57c2d48e0853c86995e63cc555de2/assets/portfolio/v4/mindful-miles-stack.svg" alt="React, Vite, Node.js, Express, Overpass API, OpenStreetMap" width="496">

### [CourtEase](https://github.com/AkshitMishra1107/courtease)

Academic legal-tech prototype that combines judgment search, document summarization and case-management workflows. Users can search judgments through Indian Kanoon, upload sample documents for AI-assisted summaries, and organize case notes, hearing dates and status updates. It is a research and workflow demonstration, not a production legal service.

<img src="https://raw.githubusercontent.com/AkshitMishra1107/AkshitMishra1107/0145c07f079606c56e65aee1ecfeb847ae097be2/assets/portfolio/v4/courtease-stack.svg" alt="Node.js, Express, Firebase, Gemini API, Indian Kanoon API" width="473">

## Experience

### Data Analyst Intern · RSPL Group
Gurugram, India · June–July 2026

- Engineered a scalable Qlik Sense data model connecting six fact tables to item and plant dimensions through composite link tables, with zero synthetic keys.
- Built an enterprise reporting dashboard consolidating stock movement, pending orders, in-transit inventory and month-to-date sales KPIs. Extended reporting to Power BI using DAX measures.
- Standardized shared date-range variables and Pick/Match toggles, validated data queries, and collaborated with stakeholders to translate ambiguous requirements into a solution adopted across teams.

### Co-Founder · Aurum Digital
Remote · 2025

- Ran a digital growth initiative for local businesses, including market research, content strategy, branding, client outreach and delivery.

## Education

**Thapar Institute of Engineering & Technology (TIET)** · Patiala, Punjab  
B.E. in Computer Science and Business Systems · 2024–2028 · CGPA: 8.22/10

**Police DAV Public School** · Ludhiana, Punjab  
Senior Secondary (XII): 94.4% · Secondary (X): 97.4% · 2024

## Certifications & learning

- **AWS Academy Graduate:** Cloud Foundations and Cloud Developing (training badges)
- **Data Engineering on AWS:** Sourcing & Storage; Cataloging, Processing, Analytics & Visualization — LinkedIn Learning
- **Complete Guide to Power BI for Data Analysts** — Microsoft Press / LinkedIn Learning
- **Data Analytics Essentials** and **Introduction to Data Science** — Cisco
- **Getting Started with Data** — IBM
- **Social Media Marketing** — HP LIFE
- **Five Digital Marketing Strategies to Drive Conversions** — LinkedIn Learning

## Leadership & activities

- Core Design & Outreach Member, IETE Student Forum
- Core Design Member, Saturnalia
- Core Design & Marketing Member, Markfin, TIET
- Led promotional design, technical event outreach and marketing initiatives for major college events.

---

Open to internships across data engineering, analytics, product development, business operations and technology consulting.
