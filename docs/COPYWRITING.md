# Copywriting

Public-facing copy is written in English. These lines are the canonical wording for the redesign. Project statements below summarize facts recorded in `src/data/projects.json`; they do not add unrecorded metrics or business outcomes.

## Shared identity

- **Name:** Rahmat Suhadi
- **Role:** Software Developer
- **Location:** Yogyakarta, Indonesia
- **Short descriptor:** Frontend engineering · Full-stack applications · Digital systems
- **Core statement:** I build web applications, dashboards, and digital systems by connecting thoughtful interfaces with reliable engineering.

## Homepage

### Hero

**Eyebrow:** Software Developer · Yogyakarta, Indonesia  
**Headline:** Building digital products that feel simple, even when the systems behind them are complex.  
**Supporting copy:** I develop web applications, dashboards, and digital experiences, connecting thoughtful interfaces with reliable systems and practical solutions.  
**Primary CTA:** Explore My Work  
**Secondary CTA:** Get to Know Me  
**Location label:** Based in Yogyakarta, Indonesia

Do not display an availability indicator. The source data does not establish current availability.

### About preview

**Eyebrow:** A little about me  
**Heading:** Connecting thoughtful interfaces with systems that work.  
**Copy:** I’m Rahmat, a software developer based in Yogyakarta. I build web applications with React, Next.js, Nuxt, and TypeScript, and work across the API and backend pieces a product needs. I care about making complex workflows clear, keeping interfaces responsive, and leaving code that a team can maintain.  
**CTA:** More About Me  
**Resume CTA:** Download Résumé

### What I build

**Section heading:** What I build  
**Intro:** From the first interaction to the data behind it, I work on the parts that make a web product useful day to day.

1. **Frontend Engineering** — Responsive interfaces built with React, Next.js, or Nuxt, with careful attention to states, accessibility, and maintainable components.
2. **Full-stack Applications** — Working across the interface, application logic, and APIs to connect a complete product flow.
3. **Dashboards & Digital Systems** — Tools for managing projects, files, services, and operational data, shaped around the work people need to do.
4. **Performance & API Integration** — Integrating REST APIs and third-party services, then keeping loading, feedback, and error states clear.

### Selected projects

**Eyebrow:** Selected work  
**Heading:** Systems built for real workflows.  
**Intro:** A few projects that show how I work across interfaces, data, and application behavior.  
**Archive CTA:** View All Projects

Homepage summaries:

- **Khayangan** — A customer portal for configuring cloud servers, placing orders, and monitoring virtual machines. **Role:** Frontend Engineer, end-user portal.
- **Parisada Meet** — An internal video meeting platform built with LiveKit SFU and server-side recording. **Role:** Full-stack Engineer.
- **Karthi Arta** — A personal finance PWA designed for offline transaction tracking, with AI-assisted receipt scanning. **Role:** Creator and Full-stack Developer.

### How I work

**Eyebrow:** My approach  
**Heading:** Good software starts with understanding the work.  
**Intro:** I try to make the next step clear, from the first conversation to the details people use every day.

1. **Understand the problem** — Learn who uses the product, what slows them down, and which constraints the system has to respect.
2. **Build with intention** — Choose a straightforward structure, connect the right data, and make the important states visible.
3. **Refine the details** — Test the flow across screen sizes, handle edge cases, and improve the parts that make the product easier to use and maintain.

### Contact section

**Eyebrow:** Have something in mind?  
**Heading:** Have an idea worth building?  
**Copy:** Let’s talk about a development role, a collaboration, or a useful product you’re working on.  
**CTA:** Let’s Talk  
**Handwritten annotation:** Start with a conversation.

### Footer

**Short statement:** Software developer building web applications and digital systems.  
**Navigation:** Home · About · Projects · Contact  
**Social labels:** GitHub · LinkedIn · Email  
**Location:** Yogyakarta, Indonesia

## About page

**Eyebrow:** About Rahmat  
**H1:** Software built around how people work.  
**Lead:** I’m Rahmat Suhadi, a software developer based in Yogyakarta. I work on web applications that connect clear interfaces with the systems and data behind them.

**Body:**

I started with web development and have since worked across frontend applications, REST API integrations, dashboards, and business workflows. My projects include cloud service portals, construction document tools, booking systems, and an offline-first personal finance app.

I pay attention to the full interaction: how someone finds the next action, what happens while data loads or fails, and whether the code can be understood by the next person working on it. I enjoy turning a complicated workflow into something people can use with confidence.

**Section headings:** Experience · Technical skills · Education  
**Résumé CTA:** Download Résumé

Experience and education entries must be generated from the existing factual records and must not resolve the Carakan date discrepancy without confirmation.

## Projects archive page

**Eyebrow:** Selected work / archive  
**H1:** Projects shaped around real work.  
**Intro:** Web applications, dashboards, and digital systems I’ve helped build, with a closer look at my role and the decisions behind each one.

Card metadata should use the existing project name, category, and verified stack. Avoid invented tags such as “award-winning,” “enterprise-grade,” or “high performance.”

## Project detail template

Use these labels where data is available:

- **Back link:** All Projects
- **Metadata:** Category · My role
- **Overview:** Overview
- **Challenge:** The challenge
- **Contribution:** My contribution
- **Implementation:** What I built
- **Technical section:** Technical decisions
- **Screenshots:** In the product
- **Related navigation:** Previous project · Next project
- **Link labels:** Visit project / View source (only if URL exists)

Project-specific copy:

### Khayangan

**Overview:** Khayangan is a cloud platform with a customer portal for configuring virtual server resources, placing orders, and checking instance status. I worked on the end-user portal.

**Challenge:** Customers needed a clearer way to choose CPU, memory, storage, and operating system options, understand the changing price, and check their virtual machine status without relying on support for routine information.

**My contribution:** I built the configuration flow and customer dashboard in Next.js, connected the interface to an internal REST API, and added dynamic form validation and state management for server configuration and status views.

**Stack:** Next.js, TypeScript, Tailwind CSS, REST API, Zustand.

### Parisada Meet

**Overview:** Parisada Meet is an internal video meeting platform. My recorded role covers full-stack work across the meeting interface and services for room access and recording.

**Challenge:** The project aimed to support internal meetings with an experience connected to the organization’s own account environment and recording storage.

**My contribution:** I worked on room token and access handling, meeting scheduling, the interactive meeting room, LiveKit SFU integration, and server-side recording storage in private S3 storage.

**Stack:** Next.js, TypeScript, Node.js, LiveKit SFU, WebRTC, Tailwind CSS, Zustand.

Avoid claims about encryption, compliance, cost savings, or comparative scalability in public copy unless those details are verified and approved. They appear in the current record as broad claims without supporting evidence.

### Taman Budaya Yogyakarta Booking System

**Overview:** A web reservation and facility management system for Taman Budaya Yogyakarta.

**Challenge:** The previous site provided information but did not support digital reservations. Manual scheduling made it difficult to prevent conflicting bookings and follow applications, payments, and facility use.

**My contribution:** I built an interactive availability calendar, a rental request and document verification workflow, approval steps, and management views for renter data and reports.

**Stack:** Yii2, PHP, Bootstrap, MySQL, jQuery.

### CDE: Common Data Environment

**Overview:** A Common Data Environment for construction projects, where teams manage project files and review construction documents.

**Challenge:** Project teams needed to navigate nested file structures, track document revisions, and see the state of cross-stakeholder approvals.

**My contribution:** As a frontend engineer, I built file navigation and actions, document preview and revision history, and the interface for submission, review, revision, and approval states. Pinia manages synchronized file and folder state.

**Stack:** Nuxt.js, Vue.js, Tailwind CSS, Pinia, REST API.

### Tridaya Merauke

**Overview:** A public infrastructure monitoring system for projects in Merauke Regency.

**Challenge:** The existing monitoring interface needed clearer navigation and ways to compare planned progress with reported progress across project areas.

**My contribution:** I refactored the frontend, added project progress visualizations including S-curves, and implemented district-based data filters.

**Stack:** Nuxt.js, Vue.js, Tailwind CSS, Chart.js, REST API.

### Jalanin & Internship Portal

**Overview:** A refresh of the Jalanin company website and internship information portal.

**Challenge:** The previous site needed a current presentation, a better mobile experience, and a clearer structure for internship requirements and application steps.

**My contribution:** I implemented the redesigned responsive pages and built an internship program catalogue with division filters, requirements, and application calls to action.

**Stack:** Nuxt.js, Vue.js, Tailwind CSS.

### Sleman Mart: Customer Storefront

**Overview:** Sleman Mart is a local SME marketplace. I worked on its customer-facing storefront, which uses a Next.js frontend and a Laravel REST API.

**Challenge:** Product discovery and ordering needed to move beyond a static catalogue and manual WhatsApp ordering, including support for multi-item carts.

**My contribution:** I built product listings, search, category filters, a shopping cart, and a checkout flow for the customer portal.

**Stack:** Next.js, TypeScript, Tailwind CSS, REST API.

### Karthi Arta

**Overview:** Karthi Arta is an open-source personal finance PWA for recording transactions, including when offline, with an AI-assisted receipt scanning flow.

**Challenge:** Manual expense entry can interrupt the habit of tracking spending, and a cloud-only app may be unavailable when a connection drops.

**My contribution:** I built the PWA, used IndexedDB for local transaction data, added background synchronization, and integrated Gemini Vision to extract transaction details from receipt images.

**Stack:** Next.js, TypeScript, PWA, IndexedDB, Tailwind CSS, Gemini AI API.  
**Source:** GitHub repository link from the project record.

Avoid claiming the app works “100% offline,” that scanning saves a specific amount of time, or that it has a particular user count.

## Contact page

**Eyebrow:** Get in touch  
**H1:** Let’s talk about what you’re building.  
**Copy:** For development opportunities, collaborations, or a product idea, email is the best way to reach me.  
**Primary CTA:** Email Rahmat  
**Contact methods:** Email · GitHub · LinkedIn

## 404 page

**Eyebrow:** 404 / PAGE NOT FOUND  
**H1:** This page isn’t here.  
**Copy:** The address may have changed or the page may no longer be available.  
**CTA:** Back to Home

## Metadata drafts

- **Home title:** Rahmat Suhadi | Software Developer in Yogyakarta
- **Home description:** Rahmat Suhadi builds web applications, dashboards, and digital systems with React, Next.js, Nuxt, TypeScript, and practical API integration.
- **About title:** About Rahmat Suhadi
- **Projects title:** Selected Projects | Rahmat Suhadi
- **Contact title:** Contact Rahmat Suhadi
- **Project detail title/description:** Use the official project name and its concise verified overview.
