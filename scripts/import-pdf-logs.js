const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');

const env = fs.readFileSync('.env.local', 'utf8');
const url = env.match(/NEXT_PUBLIC_SUPABASE_URL=(.*)/)[1].trim();
const key = env.match(/NEXT_PUBLIC_SUPABASE_ANON_KEY=(.*)/)[1].trim();
const supabase = createClient(url, key);

const rawEntries = [
  {
    date: '2026-08-11',
    company: 'MMIPL',
    project: 'STRUCTURE APP',
    workDone: [
      'Implemented offline photo capture facility for fieldwork structure inspection',
      'Added canvas dimension overlay and measurement input controls',
      'Configured local client-side storage with IndexedDB for offline-to-online sync'
    ]
  },
  {
    date: '2026-08-12',
    company: 'MMIPL',
    project: 'TRACKING APP',
    workDone: [
      'Analyzed background tracking accuracy and location drift issues',
      'Added battery optimization bypass logic for continuous employee tracking',
      'Integrated real-time battery status monitoring on web dashboard'
    ]
  },
  {
    date: '2026-08-13',
    company: 'MMIPL',
    project: 'TRACKING APP',
    workDone: [
      'Configured Android background location permissions and power-saving handling',
      'Implemented location ping batching queue for network-constrained areas',
      'Updated backend telemetry endpoints for battery and connectivity health logging'
    ]
  },
  {
    date: '2026-08-14',
    company: 'MMIPL',
    project: 'TRACKING APP',
    workDone: [
      'Resolved mobile application startup crashes and runtime initialization exceptions',
      'Fixed battery status \'unknown\' reporting on specific Android OEM models',
      'Updated dashboard UI with live device status, network mode, and battery levels'
    ]
  },
  {
    date: '2026-08-15',
    company: 'MMIPL',
    project: 'STRUCTURE APP',
    workDone: [
      'Implemented client-side image compression to optimize storage memory on field tablets',
      'Added automatic upload retry queue when network connectivity is restored',
      'Configured camera resolution constraints and aspect ratio preservation'
    ]
  },
  {
    date: '2026-08-17',
    company: 'MMIPL',
    project: 'TRACKING APP',
    workDone: [
      'Fixed auto-tracking precision using precise setTimeout chains and background tasks',
      'Added in-app update check notification prompt on HomeScreen for active sessions',
      'Prepared app bundle version v1.1.0 and conducted end-to-end verification'
    ]
  },
  {
    date: '2026-08-18',
    company: 'MMIPL',
    project: 'TRACKING APP',
    workDone: [
      'Configured Google Drive direct APK download link for employee OTA app updates',
      'Fixed offline session restoration logic upon application restart',
      'Fixed IST timezone grouping and date formatting on backend attendance reports'
    ]
  },
  {
    date: '2026-08-19',
    company: 'MMIPL',
    project: 'TRACKING APP',
    workDone: [
      'Simulated employee route tracking and verified polyline drawing precision on maps',
      'Optimized MongoDB/PostgreSQL location history indexing for fast query retrieval',
      'Enhanced admin portal date-wise employee movement filters and speed metrics'
    ]
  },
  {
    date: '2026-08-20',
    company: 'MMIPL',
    project: 'MMIPL AI HUB',
    workDone: [
      'Architectural planning for Enterprise Offline/Local RAG Knowledge Bank',
      'Evaluated local workstation hardware constraints, CPU/GPU limits, and LLM choices',
      'Initialized project repository with Next.js frontend, FastAPI backend, and ChromaDB'
    ]
  },
  {
    date: '2026-08-21',
    company: 'MMIPL',
    project: 'STRUCTURE APP',
    workDone: [
      'Redesigned Structure App dashboard with Lucide icons and clean light theme',
      'Replaced technical database labels with user-friendly terminology per manager review',
      'Implemented modern Plus Jakarta Sans typography and resolved AI Hub CORS/Auth issues'
    ]
  },
  {
    date: '2026-08-22',
    company: 'MMIPL',
    project: 'STRUCTURE APP',
    workDone: [
      'Added individual survey report download and user-wise + date range filters',
      'Implemented individual photo/sketch direct download and bulk ZIP export toolbar',
      'Built comprehensive Excel export with full details and cloud media links'
    ]
  },
  {
    date: '2026-08-24',
    company: 'MMIPL',
    project: 'MMIPL AI HUB',
    workDone: [
      'Configured document parsing pipeline for technical PDFs, Word docs, and site notes',
      'Implemented context-grounded document QA to prevent hallucination in responses',
      'Added project-level document grouping and granular search scope selection'
    ]
  },
  {
    date: '2026-08-25',
    company: 'MMIPL',
    project: 'MMIPL AI HUB',
    workDone: [
      'Evaluated UI framework performance and transition responsiveness for office workstations',
      'Redesigned chat message container with streaming indicators and document citation pills',
      'Tuned text chunking parameters for multi-page engineering reports and tabulated data'
    ]
  },
  {
    date: '2026-08-26',
    company: 'MMIPL',
    project: 'MMIPL AI HUB',
    workDone: [
      'Configured Ollama with local embeddings model (nomic-embed-text) on workstation',
      'Setup multi-user project workspace and local repository synchronization',
      'Implemented document upload validation, OCR text extraction, and vector index generation'
    ]
  },
  {
    date: '2026-08-27',
    company: 'MMIPL',
    project: 'MMIPL AI HUB',
    workDone: [
      'Profiled LLM inference latency and token generation bottlenecks on local hardware',
      'Implemented in-memory caching layer for repetitive document queries and metadata',
      'Fixed project document listing API endpoint (GET /api/documents/?project_id=2)'
    ]
  },
  {
    date: '2026-08-28',
    company: 'MMIPL',
    project: 'MMIPL AI HUB',
    workDone: [
      'Mobile browser responsive layout adjustments for AI Hub chat interface',
      'Tested chat session state persistence across browser refresh and tab switches',
      'Added error boundary and toast notifications for network timeouts during inference'
    ]
  },
  {
    date: '2026-08-29',
    company: 'MMIPL',
    project: 'MMIPL AI HUB',
    workDone: [
      'Benchmarked custom prompt templates for technical civil engineering queries',
      'Adjusted vector similarity threshold parameters to optimize retrieval precision',
      'Added server resource monitoring endpoint for GPU and system memory tracking'
    ]
  },
  {
    date: '2026-08-31',
    company: 'MMIPL',
    project: 'MMIPL AI HUB',
    workDone: [
      'Overhauled LLM service architecture for fast streaming responses matching commercial platforms',
      'Configured Server-Sent Events (SSE) /api/chat/stream pipeline for instant token streaming',
      'Added live token count, latency metrics, and smooth autoscroll in chat window'
    ]
  },
  {
    date: '2026-09-01',
    company: 'MMIPL',
    project: 'MMIPL AI HUB',
    workDone: [
      'Enhanced General Library search for images, schematics, and drawing files',
      'Resolved query routing bugs where uploaded project library files were omitted in RAG search',
      'Added file preview modal supporting image zoom, PDF preview, and metadata viewer'
    ]
  },
  {
    date: '2026-09-02',
    company: 'MMIPL',
    project: 'MMIPL AI HUB',
    workDone: [
      'Configured local office LAN IP & port binding for multi-user internal office network access',
      'Fixed CORS headers and firewall configuration for seamless workstation client access',
      'Implemented role-based project isolation ensuring private chat threads per user session'
    ]
  },
  {
    date: '2026-09-03',
    company: 'MMIPL',
    project: 'MMIPL AI HUB',
    workDone: [
      'Conducted multi-user concurrent load test across internal office network',
      'Optimized vector store indexing speed and background embedding worker queue',
      'Added admin metrics dashboard for monitoring daily active chats and query latency'
    ]
  },
  {
    date: '2026-09-04',
    company: 'MMIPL',
    project: 'MMIPL AI HUB',
    workDone: [
      'Implemented custom UI styling, typography polish, and responsive grid layout',
      'Handled special celebratory event landing page integration and audio player widget',
      'Deployed bug fixes for navigation bar, active session state, and user profile drawer'
    ]
  },
  {
    date: '2026-09-05',
    company: 'MMIPL',
    project: 'MMIPL AI HUB',
    workDone: [
      'Configured admin access controls: public project visibility with private user chat logs',
      'System metrics dashboard integration (GET /api/system/metrics) for CPU/RAM telemetry',
      'Initiated Aptitude Test MMIPL assessment portal redesign from company syllabus'
    ]
  },
  {
    date: '2026-09-07',
    company: 'MMIPL',
    project: 'APTITUDE TEST MMIPL',
    workDone: [
      'Designed database schema and question bank models for Aptitude & Technical exams',
      'Built candidate registration screen with validation (Name, College, Mobile, Post Applied)',
      'Structured question categorization: Aptitude, Technical, Verbal, and Accountancy'
    ]
  },
  {
    date: '2026-09-08',
    company: 'MMIPL',
    project: 'APTITUDE TEST MMIPL',
    workDone: [
      'Implemented secure assessment environment with fullscreen enforcement and tab-switch warning',
      'Added countdown timer with automatic test submission on timer expiration',
      'Built responsive MCQ options grid with instant state persistence in localStorage'
    ]
  },
  {
    date: '2026-09-09',
    company: 'MMIPL',
    project: 'APTITUDE TEST MMIPL',
    workDone: [
      'Integrated confidential answer key validation logic hidden from candidate inspection',
      'Designed candidate test submission screen showing final score and percentage breakdown',
      'Added section-wise score segregation for quantitative aptitude and technical domains'
    ]
  },
  {
    date: '2026-09-10',
    company: 'MMIPL',
    project: 'APTITUDE TEST MMIPL',
    workDone: [
      'Integrated Google Apps Script webhook to automatically log test results into company Google Sheet',
      'Configured candidate metadata payload (timestamp, candidate details, section scores, total marks)',
      'Added robust offline fallback and submission retry mechanism on network fluctuations'
    ]
  },
  {
    date: '2026-09-11',
    company: 'MMIPL',
    project: 'APTITUDE TEST MMIPL',
    workDone: [
      'Fixed question pagination sync where question numbers failed to update during navigation',
      'Added subjective written text-input answer fields for technical diagram and coding questions',
      'Enhanced Google Sheets reporting to record question-wise right/wrong breakdown and score analysis'
    ]
  },
  {
    date: '2026-09-12',
    company: 'MMIPL',
    project: 'APTITUDE TEST MMIPL',
    workDone: [
      'Conducted end-to-end candidate simulation testing across mobile and desktop viewports',
      'Fixed input field focus and virtual keyboard overlap issues on Android mobile devices',
      'Verified real-time Google Sheets row creation and score tallying accuracy'
    ]
  },
  {
    date: '2026-09-14',
    company: 'MMIPL',
    project: 'MMIPL AI HUB',
    workDone: [
      'Prepared low-memory model optimization profile for office workstations with 4GB VRAM',
      'Implemented quantized model fallbacks and optimized context window parameters',
      'Cleaned up redundant UI pills and simplified AI assistant mode selections'
    ]
  },
  {
    date: '2026-09-15',
    company: 'MMIPL',
    project: 'MMIPL AI HUB',
    workDone: [
      'Streamlined Chat UI by removing raw technical model strings for a cleaner executive look',
      'Added clear user-friendly tags: \'Normal Reports & Letters\' and \'Recommended\'',
      'Fixed model inference pipeline on office hardware to ensure dependable report generation'
    ]
  },
  {
    date: '2026-09-16',
    company: 'MMIPL',
    project: 'PRESCREENING APP',
    workDone: [
      'Audited candidate prescreening evaluation form layout and print stylesheet',
      'Identified CSS media query page-break issues causing content overflow in printed reports',
      'Standardized font hierarchies and table borders for professional company letterhead export'
    ]
  },
  {
    date: '2026-09-17',
    company: 'MMIPL',
    project: 'PRESCREENING APP',
    workDone: [
      'Resolved print styling defects, margin overflows, and page-break clipping in prescreening reports',
      'Refactored form elements, signature blocks, and interviewer rating grids for multi-page print',
      'Prepared optimized production build and assets for Netlify deployment'
    ]
  },
  {
    date: '2026-09-18',
    company: 'MMIPL',
    project: 'MMIPL AI HUB',
    workDone: [
      'Fixed Python NameError for general_context variable in RAG inference pipeline',
      'Updated chat and vector search service modules, added system architecture documentation',
      'Indexed comprehensive engineering and inundation map PDF reports into vector database'
    ]
  },
  {
    date: '2026-09-19',
    company: 'MMIPL',
    project: 'MMIPL AI HUB',
    workDone: [
      'Verified end-to-end document question answering against newly indexed engineering survey maps',
      'Confirmed git staging, commit integrity, and remote sync across workspace repositories',
      'Tested Prescreening portal production link and cross-browser print output fidelity'
    ]
  },
  {
    date: '2026-09-21',
    company: 'MMIPL',
    project: 'MMIPL WORKSPACE',
    workDone: [
      'Conducted full audit of Antigravity workspace development activities and repository logs',
      'Consolidated project milestones across Structure App, Tracking App, AI Hub, Aptitude, Prescreening',
      'Generated comprehensive day-by-day executive work lognote documentation in PDF'
    ]
  }
];

async function run() {
  console.log('Total entries to import:', rawEntries.length);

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

  // 2. Fetch or create all projects
  const { data: existingProjects, error: projErr } = await supabase
    .from('projects')
    .select('id, name')
    .eq('company_id', companyId);
  if (projErr) throw projErr;

  const projectMap = new Map();
  existingProjects.forEach(p => projectMap.set(p.name, p.id));

  // Check if MMIPL WORKSPACE exists, if not create it
  if (!projectMap.has('MMIPL WORKSPACE')) {
    console.log('Creating project: MMIPL WORKSPACE');
    const { data: newProj, error: newProjErr } = await supabase
      .from('projects')
      .insert({
        company_id: companyId,
        name: 'MMIPL WORKSPACE',
        status: 'active',
        tech_stack: 'Antigravity IDE, Full Workspace Projects Audit & Documentation'
      })
      .select()
      .single();
    if (newProjErr) throw newProjErr;
    projectMap.set('MMIPL WORKSPACE', newProj.id);
    console.log('Created MMIPL WORKSPACE with ID:', newProj.id);
  }

  console.log('All Projects mapped:', Object.fromEntries(projectMap));

  // 3. Clear existing entries in date range for MMIPL
  console.log('Cleaning up existing draft/test entries in date range 2026-08-11 to 2026-09-21...');
  const { error: delErr } = await supabase
    .from('work_logs')
    .delete()
    .eq('company_id', companyId)
    .gte('date', '2026-08-11')
    .lte('date', '2026-09-21');
  if (delErr) {
    console.error('Delete error:', delErr);
    throw delErr;
  }
  console.log('Old/draft entries in date range deleted successfully.');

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

  console.log('Inserting 36 work log records into Supabase...');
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
    .gte('date', '2026-08-11')
    .lte('date', '2026-09-21')
    .order('date', { ascending: true });

  if (vErr) throw vErr;
  console.log(`Verification: Total logs found in range = ${verifyLogs.length}`);
  verifyLogs.forEach((l, i) => {
    console.log(`${i + 1}. [${l.date}] ${l.projects.name} -> ${l.description.split('\n')[0]}...`);
  });
}

run().catch(err => {
  console.error('Execution failed:', err);
  process.exit(1);
});
