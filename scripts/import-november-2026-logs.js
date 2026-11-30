const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');

const env = fs.readFileSync('.env.local', 'utf8');
const url = env.match(/NEXT_PUBLIC_SUPABASE_URL=(.*)/)[1].trim();
const key = env.match(/NEXT_PUBLIC_SUPABASE_ANON_KEY=(.*)/)[1].trim();
const supabase = createClient(url, key);

// November 2026 work logs (13 working days)
// Skipped:
// - All Sundays: Nov 1, 8, 15, 22, 29
// - Diwali 3 days (Sat/Mon/Tue): Nov 7, 9, 10
// - Nov 14 to Nov 24
const rawEntries = [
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
    date: '2026-11-11',
    company: 'MMIPL',
    project: 'TASK_MANAGEMENT',
    workDone: [
      'Completed Stage 5G-B Prisma-to-Django migration (migrate_from_prisma.py) across 9 models preserving PKs, bcrypt hashes, UTC Day-0 dates, dependencies, SHA-256 checksums, and sequence resets',
      'Hardened migrate_from_prisma with fail-closed sandbox/test DB guards and shipped PR #1 state machine enforcement, real deliverable proof + ZIP/XLSX bomb checks, and >=10-char reopen/cancel reasons',
      'Replaced hard deletes with cascading soft-archiving (is_archived, archived_at, archived_by), concurrent refreshPromise token mutex (client.js), and self-update role/department protection'
    ]
  },
  {
    date: '2026-11-12',
    company: 'MMIPL',
    project: 'TASK_MANAGEMENT',
    workDone: [
      'Shipped T01-T03: multi-field project search & filter pills (location, client, lead, status, migration 0005), unified /dashboard (903 lines), and ProjectDrilldown.js (445 lines)',
      'Shipped T04-T06: PeopleDrilldown.js (539 lines), 1-5 star quality ratings, and automated 6/5-1/5 delivery timeliness scoring with CompanyHoliday support (migration 0006)',
      'Built T07 launch checklist automated E2E verification suite (tests/test_q01_* through tests/test_q07_launch_checklist.mjs)'
    ]
  },
  {
    date: '2026-11-13',
    company: 'MMIPL',
    project: 'TASK_MANAGEMENT',
    workDone: [
      'Retired legacy Next.js API layer (PR #14): deleted 22 app/api/* route handlers and unused lib/auth.js, lib/prisma.js, prisma/seed.js so all traffic proxies directly to Django REST Framework',
      'Implemented responsible Manager execute-or-delegate workflow (PR #15) across delegation/new/page.js, dashboard/page.js, and services.py (docs/testing/manager-assignment-validation.md)',
      'Shipped Project Members & Permissions (PR #16): ProjectMembersDialog.js, AssignTicketDialog.js, migrations 0007-0008, and fixed 9 review & race-condition findings'
    ]
  },
  {
    date: '2026-11-25',
    company: 'MMIPL',
    project: 'TASK_MANAGEMENT',
    workDone: [
      'Prepared Company Beta (PR #17): built import_company_master.py (194 lines) with migration core.0002_employee_email_optional, conflict detection, and deployment runbook',
      'Implemented 25-event cursor-paginated audit history (use-audit-history.js, app/history/page.js, TicketDetails.js, views.py) and improved employee editor & deadline correction validation',
      'Executed isolated Docker QA (docker-compose.qa.yml Postgres 16 + Django 5.1.15): 243/243 backend tests passed, 45/45 frontend tests passed, 0 lint errors, and verified 16-route build via next build --webpack'
    ]
  },
  {
    date: '2026-11-26',
    company: 'MMIPL',
    project: 'EMS COMPLAINT STUDY',
    workDone: [
      'Cloned legacy MMIPL mmipl-tech/ems-complaint (Complaint_CMS_) repository including ~261 MiB Git LFS binary assets to e:\\mmipl\\ems-complaint-study',
      'Audited ASP.NET Web Forms (.NET Framework 4.8) stack, IIS config, SqlClient code-behind queries, CrystalReports/iTextSharp/ClosedXML dependencies, and 14+ portal modules',
      'Mapped all 10 active SQL Server Express databases (ltsSQL, HRMS, VMS, EMPDIARY, MultiMantech, TaskManagerDB, etc.) in Web.config'
    ]
  },
  {
    date: '2026-11-27',
    company: 'MMIPL',
    project: 'EMS COMPLAINT STUDY',
    workDone: [
      'Audited authentication & session model (Login.aspx.cs In-Proc ASP.NET_SessionId, plaintext sender_mast.mem_pwd, missing logout cleanup, zero JWT/OIDC/REST APIs)',
      'Identified critical security vulnerabilities: hidden admn.aspx SQL execution backdoor, string-concatenated SQLi & SqlConnection leaks, ImageHandler.ashx.cs path traversal, and hardcoded AES/SMTP secrets',
      'Authored 176-line architecture_report.md (with credentials/IPs redacted) to guide shared SSO/identity planning between legacy ERP and TaskFlow'
    ]
  },
  {
    date: '2026-11-28',
    company: 'MMIPL',
    project: 'PPRUCMS',
    workDone: [
      'Authored structured 60-line root .gitignore for the PPRUCMS monorepo covering dependencies, .env/certificates (*.pem, *.key, *.pfx), uploads/, Next.js/NestJS build caches, and local DB dumps',
      'Prepared clean monorepo working tree across apps/api (NestJS + Prisma schema/migrations/seeds), apps/web (Next.js 16 PWA), pnpm-workspace.yaml, README.md, and PPRUCMS_Documentation.pdf'
    ]
  },
  {
    date: '2026-11-30',
    company: 'MMIPL',
    project: 'PPRUCMS',
    workDone: [
      'Executed initial monorepo Git commit (b2da427) consolidating the full PPRUCMS backend, frontend, Prisma setup, and system documentation under version control',
      'Verified clean repository exclusion rules and final November 2026 project deliverables across MMIPL AI Hub, TaskFlow, EMS Complaint Study, and PPRUCMS'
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
