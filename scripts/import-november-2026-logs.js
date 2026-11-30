const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');

const env = fs.readFileSync('.env.local', 'utf8');
const url = env.match(/NEXT_PUBLIC_SUPABASE_URL=(.*)/)[1].trim();
const key = env.match(/NEXT_PUBLIC_SUPABASE_ANON_KEY=(.*)/)[1].trim();
const supabase = createClient(url, key);

// November 2026 work logs (13 working days, 22 entries total)
// - TASK_MANAGEMENT logged on EVERY working day (all 13 days)
// - MMIPL AI HUB on early days (Nov 2-6)
// - PPRUCMS in middle days (Nov 11-12)
// - EMS COMPLAINT STUDY on Nov 25-26
// Skipped:
// - All Sundays: Nov 1, 8, 15, 22, 29
// - Diwali 3 days (Sat/Mon/Tue): Nov 7, 9, 10
// - Nov 14 to Nov 24
const rawEntries = [
  // --- 2026-11-02 ---
  {
    date: '2026-11-02',
    company: 'MMIPL',
    project: 'MMIPL AI HUB',
    workDone: [
      'Authored AI_HUB_MASTER_ARCHITECTURE.md (212-line blueprint covering Hybrid RAG philosophy, 4-tier VRAM budgeting, MMIPL document typology, and 5 core architectural rules)',
      'Built 456-line Hybrid RAG engine in backend/services/vector_service.py with SQLite WAL persistence (vectors.db), nomic-embed-text embeddings, and dual FAISS IndexFlatIP + BM25Okapi caches',
      'Implemented Hybrid RRF (k_rrf=60) + FlashRank Cross-Encoder reranking (ms-marco-TinyBERT-L-2-v2), ThreadPoolExecutor parallel chunking, and pauseable background auto-indexer'
    ]
  },
  {
    date: '2026-11-02',
    company: 'MMIPL',
    project: 'TASK_MANAGEMENT',
    workDone: [
      'Authored Stage 5G-B migration blueprint (docs/taskflow_stage5g_b_migration_plan.md) and built migrate_from_prisma.py management command',
      'Implemented 9-model Prisma-to-Django migration (core_employee, Project, templates, Task, Activity, SubTask, SubTaskHistory) preserving PKs, bcrypt hashes, and UTC Day-0 dates',
      'Added two-pass self-referential subtask dependency linking, SHA-256 canonical checksum verification, and PostgreSQL sequence resets (SELECT setval)'
    ]
  },

  // --- 2026-11-03 ---
  {
    date: '2026-11-03',
    company: 'MMIPL',
    project: 'MMIPL AI HUB',
    workDone: [
      'Built automated RAG & hallucination evaluation suite (evals/benchmark_dataset.json, evals/eval_engine.py, evals/run_evals.bat) across 8 IS-code tests and 2 hallucination traps',
      'Executed verified benchmark (EVAL_REPORT_2026-11-03_16-24-10.md): 87.5% accuracy (7/8 passed, 100% trap refusal, 69.4% groundedness, 18.4 tok/s) with FlashRank enabled',
      'Configured 4 hardware-optimized AI modes (technical, technical_heavy, writeup, writeup_heavy) in backend/config.py with get_installed_ollama_models smart auto-fallback'
    ]
  },
  {
    date: '2026-11-03',
    company: 'MMIPL',
    project: 'TASK_MANAGEMENT',
    workDone: [
      'Hardened migrate_from_prisma with fail-closed database guards permitting destructive --apply/--clean-target only on sandbox or test DBs plus Compose host support (253df42)',
      'Enforced PR #1 SubTask state transitions on PATCH/PUT and required real deliverable proof with file existence & company provenance checks across completion routes',
      'Blocked ZIP/XLSX bombs via metadata validation before decompression, locked operational fields (activity, executor, rating), and mandated >=10-char reopen/cancel reasons'
    ]
  },

  // --- 2026-11-04 ---
  {
    date: '2026-11-04',
    company: 'MMIPL',
    project: 'MMIPL AI HUB',
    workDone: [
      'Built context assembly & STRICT_GUARDRAILS in llm_service.py (greeting bypass, dual-library RAG + file catalog injection, RAG safety net, vision auto-attachment)',
      'Implemented abortable SSE streaming (stream_chat_with_rag) with request.is_disconnected() polling, latency logging, and auto-index pause/resume lifecycle',
      'Built smart document executive summaries (summarize_document, stream_summarize_document, generate_fallback_summary) with Ollama auto-start and hourly SQLite backups in backend/main.py'
    ]
  },
  {
    date: '2026-11-04',
    company: 'MMIPL',
    project: 'TASK_MANAGEMENT',
    workDone: [
      'Replaced hard DELETE on Task, Activity, and SubTask with cascading soft-archiving (is_archived, archived_at, archived_by) restricted to owners/supervisors',
      'Replaced token refresh callback queue in lib/api/client.js with shared refreshPromise mutex, automatic 401 retry, and unit tests (tests/test_session_refresh.mjs)',
      'Prevented privilege escalation by making role and department read-only for non-supervisors on self-updates (test_stage5b_org_management.mjs)'
    ]
  },

  // --- 2026-11-05 ---
  {
    date: '2026-11-05',
    company: 'MMIPL',
    project: 'MMIPL AI HUB',
    workDone: [
      'Added ChatSession, ChatMessage, and ReviewHistory ORM models with /api/chat/sessions, 100MB /extract-attachment, /review/history, and psutil /api/system/metrics endpoints',
      'Built /api/projects/{id}/sync-folder recursive folder sync with background indexing, project archive/retrieve, 150MB document uploads, /approve, /view, and /rename endpoints',
      'Built Next.js chat workspace (chat/page.tsx, 1390 lines), Projects Dashboard (dashboard/page.tsx, 818 lines), 4-tab Admin Console (admin/page.tsx, 1074 lines), and Sidebar live PC Load widget'
    ]
  },
  {
    date: '2026-11-05',
    company: 'MMIPL',
    project: 'TASK_MANAGEMENT',
    workDone: [
      'Shipped T01 multi-field project search & visibility: added location, client, lead, and status fields via Django migration 0005 and synced Prisma schema',
      'Enforced strict serializer validation for non-blank unique project code, name, and day0 across backend endpoints',
      'Built multi-field search and exact filter pills in app/projects/page.js with company-wide read visibility while keeping mutations role-restricted'
    ]
  },

  // --- 2026-11-06 ---
  {
    date: '2026-11-06',
    company: 'MMIPL',
    project: 'MMIPL AI HUB',
    workDone: [
      'Configured relative API proxy rewrites in next.config.ts (allowedDevOrigins for LAN & Cloudflare tunnels) and single-emission streamChat guard in frontend/lib/api.ts',
      'Created Windows ops scripts: cleanup_c_drive.bat (moved 6.64 GB Ollama models to D:\\ollama_models, freed C:\\SWSetup), fix_ollama.bat, start_hub.bat, and share_hub.bat',
      'Verified full on-premise AI Hub startup (ports 8000/3000), Cloudflare HTTPS tunnel access, and end-to-end RAG workflows'
    ]
  },
  {
    date: '2026-11-06',
    company: 'MMIPL',
    project: 'TASK_MANAGEMENT',
    workDone: [
      'Shipped T02 Unified Dashboard (app/dashboard/page.js, 903 lines) consolidating separate executor, manager, and supervisor views into one workspace',
      'Implemented Project and People tabs with role-based quick actions in Sidebar.js and auth-context.js',
      'Added resilient fallback handling when the employee directory fails to load so dashboard workflows stay operational'
    ]
  },

  // --- 2026-11-11 (Middle Days: PPRUCMS + TASK_MANAGEMENT) ---
  {
    date: '2026-11-11',
    company: 'MMIPL',
    project: 'PPRUCMS',
    workDone: [
      'Authored structured 60-line root .gitignore for the PPRUCMS monorepo covering Node/pnpm dependencies, .env/certificates (*.pem, *.key, *.crt, *.p12, *.pfx), and runtime logs',
      'Configured exclusion rules for uploads/, local SQLite/dump files, Next.js/NestJS build caches (.next/, dist/, .turbo/, *.tsbuildinfo), and compiled Prisma seed artifacts',
      'Verified clean monorepo directory exclusions across apps/api, apps/web, and shared .vscode/ team configs'
    ]
  },
  {
    date: '2026-11-11',
    company: 'MMIPL',
    project: 'TASK_MANAGEMENT',
    workDone: [
      'Shipped T03 Project Drill-Down (components/dashboard/ProjectDrilldown.js, 445 lines) with multi-tier Project -> Task -> Subtask expandable hierarchy',
      'Wired server-filtered ?project= endpoints with live Completed/Ongoing/Delayed roll-up counts and active filter preservation',
      'Built right-hand and mobile ticket detail drawer showing Assignee, Manager, Dates, Proof link, Remarks, and Audit History'
    ]
  },

  // --- 2026-11-12 (Middle Days: PPRUCMS + TASK_MANAGEMENT) ---
  {
    date: '2026-11-12',
    company: 'MMIPL',
    project: 'PPRUCMS',
    workDone: [
      'Executed initial monorepo Git commit (b2da427) consolidating apps/api (NestJS + Prisma schema/migrations/seeds) and apps/web (Next.js 16 PWA)',
      'Included root pnpm-workspace.yaml, rewritten README.md, and PPRUCMS_Documentation.pdf cleanly under version control',
      'Verified repository history and clean working tree state for leadership and team collaboration'
    ]
  },
  {
    date: '2026-11-12',
    company: 'MMIPL',
    project: 'TASK_MANAGEMENT',
    workDone: [
      'Shipped T04 People Drill-Down (components/dashboard/PeopleDrilldown.js, 539 lines) with per-employee workload breakdown, personal queues, and stale-request cleanup hooks',
      'Shipped T05 Quality Ratings (1-5 star quality ratings) across both ProjectDrilldown.js and PeopleDrilldown.js with role-based reviewer permissions',
      'Updated backend services.py and permissions.py to enforce authorized reviewer checks on deliverable ratings'
    ]
  },

  // --- 2026-11-13 ---
  {
    date: '2026-11-13',
    company: 'MMIPL',
    project: 'TASK_MANAGEMENT',
    workDone: [
      'Shipped T06 Automated Delivery Ratings on a 6/5 to 1/5 timeliness scale factoring in CompanyHoliday dates (migration 0006) and fixed timezone.now references',
      'Built T07 launch checklist automated verification suites (tests/test_q01_* through tests/test_q07_launch_checklist.mjs) covering search, drill-downs, and ratings',
      'Retired legacy Next.js API layer (PR #14): deleted 22 app/api/* route handlers and unused lib/auth.js, lib/prisma.js, prisma/seed.js (verified via test_auth_through_proxy.mjs)'
    ]
  },

  // --- 2026-11-25 ---
  {
    date: '2026-11-25',
    company: 'MMIPL',
    project: 'EMS COMPLAINT STUDY',
    workDone: [
      'Cloned legacy MMIPL mmipl-tech/ems-complaint (Complaint_CMS_) repository including ~261 MiB Git LFS binary assets to e:\\mmipl\\ems-complaint-study',
      'Audited ASP.NET Web Forms (.NET Framework 4.8) stack, IIS config, SqlClient code-behind queries, CrystalReports/iTextSharp/ClosedXML dependencies, and 14+ portal modules',
      'Mapped all 10 active SQL Server Express databases (ltsSQL, HRMS, VMS, EMPDIARY, MultiMantech, TaskManagerDB, etc.) in Web.config'
    ]
  },
  {
    date: '2026-11-25',
    company: 'MMIPL',
    project: 'TASK_MANAGEMENT',
    workDone: [
      'Implemented responsible Manager execute-or-delegate workflow (PR #15) across app/delegation/new/page.js, app/dashboard/page.js, and services.py',
      'Corrected rating identities across ProjectDrilldown.js and PeopleDrilldown.js and documented verified workflow in docs/testing/manager-assignment-validation.md',
      'Started PR #16 Project Member Assignments: added ProjectMembersDialog.js, AssignTicketDialog.js, and migration 0007_project_members_and_ticket_creation'
    ]
  },

  // --- 2026-11-26 ---
  {
    date: '2026-11-26',
    company: 'MMIPL',
    project: 'EMS COMPLAINT STUDY',
    workDone: [
      'Audited authentication & session model (Login.aspx.cs In-Proc ASP.NET_SessionId, plaintext sender_mast.mem_pwd, missing logout cleanup, zero JWT/OIDC/REST APIs)',
      'Identified critical security vulnerabilities: hidden admn.aspx SQL execution backdoor, string-concatenated SQLi & SqlConnection leaks, ImageHandler.ashx.cs path traversal, and hardcoded AES/SMTP secrets',
      'Authored 176-line architecture_report.md (with credentials/IPs redacted) to guide shared SSO/identity planning between legacy ERP and TaskFlow'
    ]
  },
  {
    date: '2026-11-26',
    company: 'MMIPL',
    project: 'TASK_MANAGEMENT',
    workDone: [
      'Completed PR #16 migration 0008_subtask_creation_fingerprint protecting idempotency across ticket edits and reassignments',
      'Fixed 9 independent review findings in one pass: assignee-only Accept/Submit, active membership checks on reopen/restore, and local proof directory-ownership checks',
      'Aligned submission states, fixed deadline correction overdue flags under row locks, standardized role-handover locking order, and verified with test_project_review_regressions.py & test_project_write_races.py'
    ]
  },

  // --- 2026-11-27 ---
  {
    date: '2026-11-27',
    company: 'MMIPL',
    project: 'TASK_MANAGEMENT',
    workDone: [
      'Built Company Master Employee Importer (backend/apps/core/management/commands/import_company_master.py, 194 lines) for PR #17 Company Beta preparation',
      'Added Django migration core.0002_employee_email_optional supporting optional employee emails and conflict detection (up to 20 detailed conflicts)',
      'Authored deployment runbook (docs/deployment/company-master-import.md) and verified 339-line test_company_master_import.py suite'
    ]
  },

  // --- 2026-11-28 ---
  {
    date: '2026-11-28',
    company: 'MMIPL',
    project: 'TASK_MANAGEMENT',
    workDone: [
      'Migrated ticket and global audit history endpoints to 25-event cursor/page pagination ({results, next, previous}) using descending indexed IDs',
      'Built shared lib/hooks/use-audit-history.js hook for app/history/page.js and TicketDetails.js handling retry, duplicate-click guard, ticket switch, and access-loss cleanup',
      'Fixed employee editor password reveal & inline errors in app/settings/page.js (test_settings_employee_edit.mjs) and enforced nonblank deadline correction reasons'
    ]
  },

  // --- 2026-11-30 ---
  {
    date: '2026-11-30',
    company: 'MMIPL',
    project: 'TASK_MANAGEMENT',
    workDone: [
      'Provisioned isolated Docker QA stack (docker-compose.qa.yml, taskflow_qa with Postgres 16 on port 5433 and Django 5.1.15 on port 8000), seeded 7 dev employees, and verified /api/v1/health/ HTTP 200 OK',
      'Executed full QA test sign-off: 243/243 backend tests passed (137.151s), 45/45 frontend tests passed (2.35s), and lint exited 0 with 0 errors',
      'Diagnosed Windows Next.js 16.4.6 Turbopack PostCSS IPC panic on app/globals.css, verified clean 16-route production build via npx next build --webpack (9.3s), and updated TASKFLOW_SETUP_AND_AUTOMATED_TESTS.md'
    ]
  }
];

async function run() {
  console.log('Total November 2026 entries to import:', rawEntries.length);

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

  // 2. Fetch existing projects & create EMS COMPLAINT STUDY if missing
  const { data: existingProjects, error: projErr } = await supabase
    .from('projects')
    .select('id, name')
    .eq('company_id', companyId);
  if (projErr) throw projErr;

  const projectMap = new Map();
  existingProjects.forEach(p => projectMap.set(p.name, p.id));

  if (!projectMap.has('EMS COMPLAINT STUDY')) {
    console.log('Creating project: EMS COMPLAINT STUDY');
    const { data: newProj, error: newProjErr } = await supabase
      .from('projects')
      .insert({
        company_id: companyId,
        name: 'EMS COMPLAINT STUDY',
        status: 'active',
        tech_stack: 'ASP.NET Web Forms (.NET Framework 4.8), IIS, SQL Server Express, CrystalReports, Git LFS'
      })
      .select()
      .single();
    if (newProjErr) throw newProjErr;
    projectMap.set('EMS COMPLAINT STUDY', newProj.id);
    console.log('Created EMS COMPLAINT STUDY with ID:', newProj.id);
  }

  // 3. Clear any existing November 2026 entries for MMIPL (safe idempotent re-run)
  console.log('Cleaning up any existing entries in date range 2026-11-01 to 2026-11-30...');
  const { error: delErr } = await supabase
    .from('work_logs')
    .delete()
    .eq('company_id', companyId)
    .gte('date', '2026-11-01')
    .lte('date', '2026-11-30');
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

  console.log(`Inserting ${insertPayload.length} November 2026 work log records into Supabase...`);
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
    .gte('date', '2026-11-01')
    .lte('date', '2026-11-30')
    .order('date', { ascending: true });

  if (vErr) throw vErr;
  console.log(`Verification: Total November 2026 logs found = ${verifyLogs.length}`);
  verifyLogs.forEach((l, i) => {
    console.log(`${i + 1}. [${l.date}] ${l.projects.name} -> ${l.description.split('\n')[0]}`);
  });
}

run().catch(err => {
  console.error('Execution failed:', err);
  process.exit(1);
});
