const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');

const env = fs.readFileSync('.env.local', 'utf8');
const url = env.match(/NEXT_PUBLIC_SUPABASE_URL=(.*)/)[1].trim();
const key = env.match(/NEXT_PUBLIC_SUPABASE_ANON_KEY=(.*)/)[1].trim();
const supabase = createClient(url, key);

// October 2026 work logs (25 working days; skipped Sundays: Oct 4, 11, 18, 25 and Navratri's last 3 days: Oct 17, 18, 19)
const rawEntries = [
  {
    date: '2026-10-01',
    company: 'MMIPL',
    project: 'TRACKING APP',
    workDone: [
      'Configured Node.js + Express backend (backend/src/server.js) for Render cloud deployment with trust proxy',
      'Set 10MB express.json payload limit for mobile base64 photo uploads and /public static Admin Dashboard serving',
      'Connected MongoDB database via Mongoose ODM and verified core server health'
    ]
  },
  {
    date: '2026-10-02',
    company: 'MMIPL',
    project: 'TRACKING APP',
    workDone: [
      'Added express-rate-limit security middleware (600 req/15m general API, 50 req/15m strict login limiter)',
      'Registered 6 API route modules (auth, punch, tracking, reports, appVersion, notifications)',
      'Verified standard rate-limit headers and endpoint routing across backend modules'
    ]
  },
  {
    date: '2026-10-03',
    company: 'MMIPL',
    project: 'TRACKING APP',
    workDone: [
      'Built employee authentication endpoints in backend/src/routes/auth.js (POST /api/auth/login, GET /api/auth/me)',
      'Validated active account status (user.active), tracked deviceName and deviceId on login, and issued JWT tokens',
      'Returned full employee profile including manager-configured autoSchedule on /me endpoint'
    ]
  },
  {
    date: '2026-10-05',
    company: 'MMIPL',
    project: 'TRACKING APP',
    workDone: [
      'Implemented manager-only user management endpoints (POST /api/auth/register, GET/POST /api/auth/users)',
      'Configured Bcrypt password hashing, custom role assignment, and per-employee ratePerKm configuration',
      'Added employee listing sorted newest first with password fields excluded from API responses'
    ]
  },
  {
    date: '2026-10-06',
    company: 'MMIPL',
    project: 'TRACKING APP',
    workDone: [
      'Built manager user update controls (PUT /api/auth/users/:employeeId, toggle-active, soft/permanent delete)',
      'Added GPS anchor point configuration (startPoint/endPoint lat/lng) and officeStartTime/officeEndTime settings',
      'Built schedule API enforcing 15-minute Android minimum interval with partial schedule merge'
    ]
  },
  {
    date: '2026-10-07',
    company: 'MMIPL',
    project: 'TRACKING APP',
    workDone: [
      'Built Over-the-Air (OTA) app update endpoint (backend/src/routes/appVersion.js) serving v1.1.0 and Google Drive APK URL',
      'Integrated launch-time version comparison in mobile App.tsx against CURRENT_APP_VERSION',
      'Added Update Available alert dialog with Update Now button opening the APK download link via Linking.openURL()'
    ]
  },
  {
    date: '2026-10-08',
    company: 'MMIPL',
    project: 'TRACKING APP',
    workDone: [
      'Built backend/src/utils/dailySummary.js (196-line core TA/DA calculation engine)',
      'Grouped GPS pings and Punch In/Out records by IST (Asia/Kolkata) date and merged into a chronological route',
      'Prepended/appended manager-configured home and office anchor coordinates to include start/return travel legs'
    ]
  },
  {
    date: '2026-10-09',
    company: 'MMIPL',
    project: 'TRACKING APP',
    workDone: [
      'Implemented Haversine point-to-point distance, cumulative KM tracking, and Billable vs Personal KM splitting',
      'Built anti-fraud OCR odometer cross-check (odometerKm = endReading - startReading, odometerDiscrepancyPercent)',
      'Added per-employee pay calculation (billableKm x ratePerKm) and monthly period accumulation in daily reports'
    ]
  },
  {
    date: '2026-10-10',
    company: 'MMIPL',
    project: 'TRACKING APP',
    workDone: [
      'Implemented mobile App.tsx session restoration from AsyncStorage with /api/auth/me check and offline cached fallback',
      'Wrapped root app in LanguageProvider with English/Hindi/Gujarati language switcher on HomeScreen.js',
      'Added Android ACCESS_BACKGROUND_LOCATION permission banner with Enable Location and Settings actions'
    ]
  },
  {
    date: '2026-10-12',
    company: 'MMIPL',
    project: 'TRACKING APP',
    workDone: [
      'Built ManualPunchScreen.js with Personal Vehicle, Public Transport, and Office Vehicle mode selection',
      'Implemented dual morning/evening camera capture (60% quality, max 1024x1024 JPEG Base64) with 5KB blank-photo validation',
      'Built high-accuracy GPS punch-in/out flow, GPS-off settings prompt, AsyncStorage status persistence, and form reset'
    ]
  },
  {
    date: '2026-10-13',
    company: 'MMIPL',
    project: 'TRACKING APP',
    workDone: [
      'Built invisible AutoTrackScreen.js background tracking component with foreground setTimeout scheduling chain',
      'Added 5-minute server autoSchedule refresh with cached fallback, day/time window check, and 5-second interval tolerance',
      'Implemented backgroundTracker.js (react-native-background-fetch + enableHeadless) and 371-line offline-first api.js with NetInfo auto-sync, plus authored TRACKING_APP_PROJECT_OVERVIEW.md'
    ]
  },
  {
    date: '2026-10-14',
    company: 'MMIPL',
    project: 'TASK_MANAGEMENT',
    workDone: [
      'Updated .env and .env.local for Django TaskFlow (DB connection, secret keys, CORS origins, OIDC SSO settings)',
      'Initialized local PostgreSQL 17 cluster (backend/local_pgdata/) on port 5433 with postgresql.conf and pg_hba.conf',
      'Created mmipl_taskflow database and taskflow_user role, and applied schema across 15+ database tables'
    ]
  },
  {
    date: '2026-10-15',
    company: 'MMIPL',
    project: 'TASK_MANAGEMENT',
    workDone: [
      'Started backend/verify_stage1.py (289-line Stage 1 sign-off verification suite) covering Checks 1-3',
      'Added Docker CLI & docker-compose.yml validation (db, backend services; taskflow_pgdata, taskflow_private_media volumes)',
      'Implemented local PG17 auto-launch (stale postmaster.pid cleanup, 30-retry port check) and Django ORM PostgreSQL verification'
    ]
  },
  {
    date: '2026-10-16',
    company: 'MMIPL',
    project: 'TASK_MANAGEMENT',
    workDone: [
      'Implemented Stage 1 Checks 4-5 in backend/verify_stage1.py against live PostgreSQL',
      'Integrated manage.py check validation confirming zero configuration, migration, or settings issues',
      'Configured manage.py test apps.core.tests runner verifying all 6/6 automated core tests pass'
    ]
  },
  {
    date: '2026-10-20',
    company: 'MMIPL',
    project: 'TASK_MANAGEMENT',
    workDone: [
      'Implemented Stage 1 Check 6-7 in backend/verify_stage1.py for BCrypt legacy Node.js password hash parity and OIDC/JWT (taskflow audience) SSO readiness',
      'Implemented Check 8 security audit: PRIVATE_MEDIA_ROOT isolation from STATIC_ROOT, AUTH_COOKIE_SAME_SITE="Lax", and CORS_ALLOWED_ORIGINS',
      'Added automated git status --porcelain hygiene scan blocking leaked .env/.venv/local_pgdata/db.sqlite3 files and finalized Stage 1 PASS/FAIL summary table'
    ]
  },
  {
    date: '2026-10-21',
    company: 'MMIPL',
    project: 'PRESCREENING APP',
    workDone: [
      'Built index.html single-page HR pre-employment screening app (2931 lines) with #134e5e design system and Outfit/Caveat fonts',
      'Implemented candidate personal/Aadhar ID, permanent/current address, contact, family, and education/employment form sections',
      'Added responsive desktop/mobile layouts with .mobile-nav-header sticky navigation and scroll-based section visibility'
    ]
  },
  {
    date: '2026-10-22',
    company: 'MMIPL',
    project: 'PRESCREENING APP',
    workDone: [
      'Built dual photo upload system (passportPhotoUploadInput gallery upload and passportCameraInput rear capture="environment" camera) with preview/remove controls',
      'Implemented real-time completion progress bar (window.updateProgress()) and multi-page A4 PDF export (window.buildScreeningPdf via jsPDF + html2canvas)',
      'Created test_pdf_qa.js Puppeteer verification and test_qa_full.js Stage 1 mobile viewport (390x844) QA suite with mobile_screenshot_*.png'
    ]
  },
  {
    date: '2026-10-23',
    company: 'MMIPL',
    project: 'PRESCREENING APP',
    workDone: [
      'Executed test_qa_full.js Stages 2-3 populating real candidate screening data (interview date: 23 October 2026)',
      'Verified window.buildScreeningPdf(sourceEl) output in A4 viewport (1280x1800) with zero browser console errors',
      'Generated verified output PDFs (test_output.pdf and Screening_Dama_Rameshbhai_.pdf)'
    ]
  },
  {
    date: '2026-10-24',
    company: 'MMIPL',
    project: 'PRESCREENING APP',
    workDone: [
      'Authored PRESCREENING_AI_ARCHITECTURE.md (57-line AI/RAG evolution roadmap for automated applicant tracking)',
      'Designed Multi-Modal Hybrid RAG pipeline (Dense Cosine + Sparse BM25 with RRF, nomic-embed-text, llama3.1:8b/qwen2.5:8b via Ollama, ChromaDB/FAISS)',
      'Defined 4-phase implementation roadmap: Resume Auto-Fill, JD Match Score (0-100%), HR Semantic Search chat, and Fraud Detection'
    ]
  },
  {
    date: '2026-10-26',
    company: 'MMIPL',
    project: 'PPRUCMS',
    workDone: [
      'Diagnosed and fixed apps/api/src/main.ts startup crash (TypeError: compression is not a function) using CJS/ESM interop fallback',
      'Configured NestJS 10 entry point with CORS whitelist, Helmet security headers, HTTP-only cookie parser, and Swagger docs at /api/docs',
      'Verified API startup on Port 4000 with Prisma ORM 5.22 + Microsoft SQL Server'
    ]
  },
  {
    date: '2026-10-27',
    company: 'MMIPL',
    project: 'PPRUCMS',
    workDone: [
      'Fixed vanishing login error messages in apps/web/services/api.ts by skipping 401 redirect on login endpoint responses',
      'Fixed Header.tsx hydration crash for users missing a last name using optional chaining fallback',
      'Fixed Sidebar.tsx disappearing navigation items during auth state transitions with null-checks and loading guards before RBAC filtering'
    ]
  },
  {
    date: '2026-10-28',
    company: 'MMIPL',
    project: 'PPRUCMS',
    workDone: [
      'Resolved monorepo workspace conflict by removing apps/web/pnpm-workspace.yaml and consolidating policies into root pnpm-workspace.yaml',
      'Cleaned duplicate entries in apps/web/.env.local and configured NEXT_PUBLIC_API_URL and NEXT_PUBLIC_GOOGLE_MAPS_KEY',
      'Deleted stale binary zip archives (uploads.zip, app.zip, api.zip, prisma.zip) from the repository'
    ]
  },
  {
    date: '2026-10-29',
    company: 'MMIPL',
    project: 'PPRUCMS',
    workDone: [
      'Rewrote README.md (248 lines, Part 1): executive summary covering 4 core pipeline RoU/RoW business problems and monorepo architecture',
      'Documented Backend stack (NestJS 10, Prisma 5.22, SQL Server, JWT dual-token, Multer, sharp, exceljs) and Frontend stack (Next.js 16, React 19, TanStack Query/Table, Zustand, Google Maps, Offline PWA)',
      'Created Mermaid entity hierarchy diagram (Client -> Zone -> GA -> Main Project -> SOP -> Crossing -> Authority Matrix -> BOQ Billing)'
    ]
  },
  {
    date: '2026-10-30',
    company: 'MMIPL',
    project: 'PPRUCMS',
    workDone: [
      'Completed README.md (Part 2): 12+ crossing task types (NHAI, NH, RL, CA, RI, DR, RDP, RDS, SF, PF, EHT, OFC) and 8-step Authority Matrix workflow',
      'Documented 8-role RBAC table, local setup & Prisma commands (prisma:generate, prisma:migrate, prisma:seed), and 30-route zero-TS-error QA guide',
      'Documented VPS (Docker SQL Server + PM2 + Nginx/SSL) and Split Cloud (Vercel + Render/Azure SQL) deployment guides plus bug fix log'
    ]
  },
  {
    date: '2026-10-31',
    company: 'MMIPL',
    project: 'PPRUCMS',
    workDone: [
      'Generated PPRUCMS_Documentation.pdf management and client presentation document',
      'Packaged complete system overview, technical architecture, statutory RoU/RoW business workflow, and deployment guide for stakeholder sharing',
      'Verified final repository state and documentation deliverables across apps/api and apps/web'
    ]
  }
];

async function run() {
  console.log('Total October 2026 entries to import:', rawEntries.length);

  // 1. Fetch company MMIPL
  const { data: companies, error: compErr } = await supabase
    .from('companies')
    .select('id, name')
    .eq('name', 'MMIPL');
  if (compErr || !companies.length) {
    throw new Error('Failed to find company MMIPL: ' + JSON.stringify(compErr));
  }
  const companyId = companies[0].id;
  console.log('Company MMIPL ID:', companyId);

  // 2. Fetch existing projects
  const { data: existingProjects, error: projErr } = await supabase
    .from('projects')
    .select('id, name')
    .eq('company_id', companyId);
  if (projErr) throw projErr;

  const projectMap = new Map();
  existingProjects.forEach(p => projectMap.set(p.name, p.id));

  // 3. Clear any existing October 2026 entries for MMIPL (safe idempotent re-run)
  console.log('Cleaning up any existing entries in date range 2026-10-01 to 2026-10-31...');
  const { error: delErr } = await supabase
    .from('work_logs')
    .delete()
    .eq('company_id', companyId)
    .gte('date', '2026-10-01')
    .lte('date', '2026-10-31');
  if (delErr) {
    console.error('Delete error:', delErr);
    throw delErr;
  }

  // 4. Prepare insert payload
  const insertPayload = rawEntries.map(entry => {
    const projectId = projectMap.get(entry.project);
    if (!projectId) {
      throw new Error(`Project not found in map: ${entry.project}`);
    }
    return {
      date: entry.date,
      company_id: companyId,
      project_id: projectId,
      sub_project_id: null,
      manager: null,
      description: entry.workDone.join('\n')
    };
  });

  console.log(`Inserting ${insertPayload.length} October 2026 work log records into Supabase...`);
  const { data: inserted, error: insertErr } = await supabase
    .from('work_logs')
    .insert(insertPayload)
    .select('id, date, project_id, description');

  if (insertErr) {
    console.error('Insert error:', insertErr);
    throw insertErr;
  }

  console.log(`Successfully inserted ${inserted.length} records!`);

  // 5. Verify by querying back
  const { data: verifyLogs, error: vErr } = await supabase
    .from('work_logs')
    .select('id, date, projects(name), description')
    .eq('company_id', companyId)
    .gte('date', '2026-10-01')
    .lte('date', '2026-10-31')
    .order('date', { ascending: true });

  if (vErr) throw vErr;
  console.log(`Verification: Total October 2026 logs found = ${verifyLogs.length}`);
  verifyLogs.forEach((l, i) => {
    console.log(`${i + 1}. [${l.date}] ${l.projects.name} -> ${l.description.split('\n')[0]}`);
  });
}

run().catch(err => {
  console.error('Execution failed:', err);
  process.exit(1);
});
