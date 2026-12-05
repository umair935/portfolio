// Single source of truth for projects, used by the work list, the
// project detail panel and the skill map.
window.PROJECTS = [
  {
    slug: 'campus-attend',
    title: 'CampusAttend',
    area: 'mobile',
    year: '2026',
    kind: 'Personal project, Flutter and Firebase',
    summary: 'Class attendance by QR code. The teacher shows a code that changes every 15 seconds, students scan it, and a Cloud Function checks the code before saving the record.',
    problem: 'Paper registers take class time, and a fixed QR code can be photographed and sent to friends who are not in the room.',
    solution: 'Each code is an HMAC of the session and the current 15-second window, so a screenshot stops working almost at once. Students cannot write attendance themselves; only the check-in function can, after it verifies the code and the class membership.',
    features: [
      'Teacher and student views with join codes for each class',
      'Rotating QR code signed with HMAC-SHA256, accepting the current and previous window',
      'Per-student percentage with the 75% rule: how many classes can still be missed or must be attended',
      'Attendance export as CSV',
      'Firestore security rules tested on the Firebase emulator in CI',
      'Demo mode with sample classes that runs without a Firebase project'
    ],
    role: 'Built the Flutter app, Cloud Functions, security rules, tests and CI.',
    stack: ['Flutter', 'Dart', 'Firebase', 'Cloud Functions', 'TypeScript', 'GitHub Actions'],
    diagram: ['Teacher screen', 'Rotating QR', 'Student scan', 'Cloud Function', 'Firestore', 'Attendance report'],
    repo: 'https://github.com/umair935/campus-attend',
    live: 'https://umair935.github.io/campus-attend/'
  },
  {
    slug: 'multicloud-run',
    title: 'multicloud-run',
    area: 'cloud',
    year: '2026',
    kind: 'Personal project, infrastructure as code',
    summary: 'One container image deployed to Google Cloud Run and Azure Container Apps, with both platforms written in Terraform and deployed from GitHub Actions without any stored cloud keys.',
    problem: 'Most multi-cloud examples deploy with long-lived service account keys and stop after the first cloud.',
    solution: 'Terraform creates the registry, runtime and a federated identity on each cloud. GitHub Actions signs in through OIDC, which only this repository and the main branch can use, builds the image once and rolls it out to both.',
    features: [
      'Cloud Run v2 service with Artifact Registry and Workload Identity Federation',
      'Azure Container Apps with Log Analytics, ACR and a user-assigned managed identity',
      'Deploy identities limited to one repository and branch',
      'Terraform owns the infrastructure; the pipeline only changes the image',
      'Small FastAPI app that reports which platform it is running on',
      'CI runs app tests, terraform fmt, validate and tflint for both stacks'
    ],
    role: 'Wrote the Terraform for both clouds, the app, and the CI and deploy workflows.',
    stack: ['Terraform', 'GCP', 'Azure', 'Docker', 'FastAPI', 'GitHub Actions'],
    diagram: ['Git push', 'GitHub Actions', 'OIDC', 'Container image', 'Cloud Run', 'Container Apps'],
    repo: 'https://github.com/umair935/multicloud-run'
  },
  {
    slug: 'projectbridge-pakistan',
    title: 'ProjectBridge Pakistan',
    area: 'backend',
    year: '2026',
    kind: 'Personal project, web platform',
    summary: 'A platform where companies post real problems, students from different universities form teams to solve them as Final Year Projects, faculty supervise, and finished projects can be bought, licensed or sponsored.',
    problem: 'Most Final Year Projects in Pakistan are built for a grade and then forgotten, while companies have problems that students could work on.',
    solution: 'Five roles (student, supervisor, company, university and admin) share one workspace. Companies post challenges, teams send proposals, supervisors review milestones, and completed projects move to a marketplace with written agreements on ownership and revenue.',
    features: [
      'Role-based accounts, with .edu.pk emails verified automatically',
      'Cross-university team formation with join requests and invites',
      'Idea hub with upvotes, discussion and suggestions matched to your skills',
      'FYP workspace: weighted milestones, Kanban tasks, files, meetings and evaluation',
      'Marketplace for buying, licensing or sponsoring finished projects',
      'Installable as a PWA; demo data in the browser so every role can be tried without signing up'
    ],
    role: 'Designed and built the whole app: data model, pages, demo data and CI.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'GitHub Actions'],
    diagram: ['Company challenge', 'Student team', 'Supervisor review', 'Workspace', 'Marketplace'],
    repo: 'https://github.com/umair935/projectbridge-pakistan',
    live: 'https://projectbridge-pakistan.vercel.app'
  },
  {
    slug: 'taskflow-api',
    title: 'TaskFlow API',
    area: 'backend',
    year: '2026',
    kind: 'Personal project, REST API',
    summary: 'A REST API for team task tracking: users, projects with member roles, and tasks with status, priority, due dates, filtering and pagination.',
    problem: 'Small teams need a task backend where people only see the projects they belong to and only owners can manage members.',
    solution: 'FastAPI with SQLAlchemy 2 on PostgreSQL. Every project route checks membership first, and non-members get a 404 so project names do not leak. Schema changes go through Alembic migrations.',
    features: [
      'JWT sign-in with scrypt password hashing',
      'Project roles: owner, member and viewer',
      'Task filters by status, priority, assignee and due date, with paging',
      'Alembic migrations checked against the models in CI',
      'Tests run on SQLite and on PostgreSQL 17',
      'Docker Compose setup with a smoke test in CI'
    ],
    role: 'Designed the data model and API, and wrote the tests, migrations, Docker setup and CI.',
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'Alembic', 'PostgreSQL', 'Docker', 'pytest'],
    diagram: ['Client', 'JWT auth', 'FastAPI routes', 'Role check', 'SQLAlchemy', 'PostgreSQL'],
    repo: 'https://github.com/umair935/taskflow-api'
  },
  {
    slug: 'devsecops-pipeline',
    title: 'DevSecOps pipeline',
    area: 'cloud',
    year: '2026',
    kind: 'Personal project, CI/CD security',
    summary: 'A GitHub Actions pipeline for a small Flask service that stops the build on code, secret, dependency or image problems, then publishes a signed image with an SBOM.',
    problem: 'Security checks are often added after release, and container images are pushed with no record of what is inside or who built them.',
    solution: 'Each check is its own job and the image job only runs when all of them pass. On main the image goes to GHCR, is signed with cosign keyless signing and carries an SBOM and build provenance.',
    features: [
      'Static analysis with CodeQL and Bandit',
      'Secret scanning of the full git history with gitleaks',
      'Dependency audit with pip-audit and Dependabot updates',
      'Trivy scans of the Dockerfile and the built image, uploaded as SARIF',
      'Syft SBOM, cosign signature and GitHub build attestation',
      'Tests with an 85% coverage gate'
    ],
    role: 'Built the service, the pipeline and the security documentation.',
    stack: ['GitHub Actions', 'Docker', 'Python', 'Flask', 'Trivy', 'CodeQL', 'Sigstore'],
    diagram: ['Push', 'Tests', 'CodeQL and gitleaks', 'pip-audit', 'Trivy', 'Signed image'],
    repo: 'https://github.com/umair935/devsecops-pipeline'
  },
  {
    slug: 'netops-toolkit',
    title: 'netops-toolkit',
    area: 'network',
    year: '2026',
    kind: 'Personal project, network automation',
    summary: 'A Python command-line tool that audits Cisco IOS configs against a hardening baseline, finds VLAN and trunk mistakes, and backs up device configs over SSH.',
    problem: 'Switch configs drift over time, and checking them by hand for telnet, missing passwords or unused VLANs is slow and easy to get wrong.',
    solution: 'The tool parses IOS configs into a tree and checks them against rules written in YAML. Backups are pulled with Netmiko, cleaned of lines that change every time, stored by date and compared with the previous copy.',
    features: [
      'Baseline of 19 rules: SSH only, password encryption, AAA, logging, NTP and more',
      'VLAN report: VLANs used but not defined, trunks allowing every VLAN, unused VLANs',
      'Interface summary with mode, VLAN and description',
      'Config backup with a diff against the last run',
      'Markdown and JSON reports, with a --fail-on option for CI',
      'Sample configs: one passes every check, one fails them all'
    ],
    role: 'Wrote the parser, rules, CLI, tests and CI.',
    stack: ['Python', 'Netmiko', 'VLANs', 'SSH', 'pytest', 'GitHub Actions'],
    diagram: ['Device or file', 'Config parser', 'YAML rules', 'Audit score', 'Report'],
    repo: 'https://github.com/umair935/netops-toolkit'
  },
  {
    slug: 'ollama-rag-stack',
    title: 'Ask your documents',
    area: 'data',
    year: '2026',
    kind: 'Personal project, local AI',
    summary: 'Upload PDFs and notes, ask questions, and get answers with page references from a language model running entirely on your own machine through Ollama.',
    problem: 'Searching long PDFs for one detail is slow, and pasting private documents into a cloud chatbot is often not allowed.',
    solution: 'Documents are split into overlapping chunks, embedded with a local Ollama model and stored in SQLite. For each question only the closest passages go to the chat model, which must answer from them and cite them.',
    features: [
      'PDF, TXT and Markdown upload from the browser or the API',
      'Chunking on paragraph and sentence boundaries with page numbers kept',
      'Cosine search over embeddings stored in SQLite',
      'Grounded answers with numbered citations shown next to the source passages',
      'Questions that match nothing are answered without calling the model',
      'One docker compose command downloads the models and starts everything; CI runs the real stack with small models'
    ],
    role: 'Designed and built the API, retrieval pipeline, web UI, Docker setup and tests.',
    stack: ['Python', 'Ollama', 'SQLite', 'Docker Compose', 'GitHub Actions'],
    diagram: ['PDF upload', 'Chunks', 'Embeddings', 'Cosine search', 'Local LLM', 'Answer with citations'],
    repo: 'https://github.com/umair935/ollama-rag-stack'
  },
  {
    slug: 'gitops-kind-lab',
    title: 'GitOps kind lab',
    area: 'cloud',
    year: '2026',
    kind: 'Personal project, Kubernetes',
    summary: 'A laptop Kubernetes lab: one script creates a three-node kind cluster with ingress-nginx and Argo CD, which then deploys a Helm-packaged app straight from Git.',
    problem: 'Learning Kubernetes and GitOps usually needs a cloud cluster, and most tutorials stop at kubectl apply instead of showing a real deployment flow.',
    solution: 'Everything runs locally in Docker. A small app is packaged as a Helm chart with production habits, and an Argo CD Application keeps the cluster in sync with the repository, with pruning and self-heal.',
    features: [
      'Three-node kind cluster with ports 80 and 443 mapped to the ingress controller',
      'Helm chart with non-root pods, read-only filesystem, probes, PDB, optional HPA and a helm test hook',
      'Zero-downtime rolling updates triggered by a config checksum',
      'Argo CD automated sync, prune and self-heal',
      'Step-by-step guide from setup to rollback',
      'CI renders and schema-checks the chart, then installs and tests it on a real kind cluster'
    ],
    role: 'Built the app, chart, cluster setup, Argo CD configuration, scripts, guide and CI.',
    stack: ['Kubernetes', 'Helm', 'Argo CD', 'Docker', 'Python', 'GitHub Actions'],
    diagram: ['Git push', 'Argo CD', 'Helm chart', 'kind cluster', 'Ingress', 'App pods'],
    repo: 'https://github.com/umair935/gitops-kind-lab'
  },
  {
    slug: 'cloudfront-deploy-kit',
    title: 'cloudfront-deploy-kit',
    area: 'cloud',
    year: '2026',
    kind: 'Personal project, infrastructure as code',
    summary: 'Terraform modules for a static site on a private S3 bucket behind CloudFront, deployed by GitHub Actions with short-lived OIDC credentials instead of stored AWS keys.',
    problem: 'Static sites on S3 are often made public or deployed with long-lived access keys saved as repository secrets.',
    solution: 'The bucket stays private and only one CloudFront distribution can read it through Origin Access Control. GitHub Actions assumes an IAM role through OIDC that only this repository and branch can use.',
    features: [
      'Private, encrypted S3 bucket with all public access blocked',
      'CloudFront with Origin Access Control, HTTP/3, managed cache and security header policies',
      'Optional custom domain with ACM DNS validation and Route 53 records',
      'GitHub OIDC deploy role limited to syncing the bucket and invalidating the cache',
      'Deploy workflow with sensible cache headers',
      'CI runs terraform fmt, validate and tflint'
    ],
    role: 'Wrote the Terraform modules, example, deploy workflow and documentation.',
    stack: ['Terraform', 'AWS S3', 'AWS CloudFront', 'AWS IAM', 'GitHub Actions'],
    diagram: ['GitHub Actions', 'OIDC role', 'Private S3', 'CloudFront', 'Visitor'],
    repo: 'https://github.com/umair935/cloudfront-deploy-kit'
  },
  {
    slug: 'aws-cost-bot',
    title: 'aws-cost-bot',
    area: 'cloud',
    year: '2026',
    kind: 'Personal project, serverless',
    summary: 'A scheduled AWS Lambda that sends yesterday\'s AWS bill to Telegram every morning, with month-to-date spend, the month-end forecast, top services and budget alerts.',
    problem: 'On student and free-tier accounts, a forgotten instance or NAT gateway can run up a bill that is only noticed at the end of the month.',
    solution: 'A daily Lambda queries Cost Explorer, formats a short report and sends it to Telegram or email, flagging when spend or the forecast passes your thresholds. The bot token is read from SSM Parameter Store at run time.',
    features: [
      'Yesterday by service, change from the day before, month to date and forecast',
      'Monthly budget and daily spend alerts',
      'Telegram delivery with the token in an SSM SecureString; optional SES email',
      'Least-privilege IAM and an EventBridge Scheduler trigger in the SAM template',
      'Handles month boundaries and new accounts without forecast data',
      'Unit tests with fake AWS clients; CI lints the template and runs sam build'
    ],
    role: 'Built the Lambda, report logic, SAM template, tests and documentation.',
    stack: ['Python', 'AWS Lambda', 'AWS SAM', 'AWS IAM', 'GitHub Actions'],
    diagram: ['EventBridge schedule', 'Lambda', 'Cost Explorer', 'Telegram'],
    repo: 'https://github.com/umair935/aws-cost-bot'
  },
  {
    slug: 'salah-times',
    title: 'Salah Times',
    area: 'mobile',
    year: '2026',
    kind: 'Personal project',
    summary: 'Flutter app that calculates prayer times on the device for 22 Pakistani cities, with a countdown to the next prayer and the Qibla direction. No internet or location permission needed.',
    problem: 'Many prayer apps need a connection, ask for location access or show ads, and their method settings are hard to understand.',
    solution: 'Prayer times are computed from the sun\'s position with the standard astronomical method, checked against published timetables, and shown in Pakistan time whatever the phone\'s time zone.',
    features: [
      'Fajr, Sunrise, Dhuhr, Asr, Maghrib and Isha for 22 cities with search',
      'Karachi, MWL, ISNA, Egyptian and Umm al-Qura methods; Hanafi or standard Asr',
      'Live countdown that rolls over to tomorrow\'s Fajr',
      'Qibla bearing with a compass card',
      'Tests match published Lahore timetables to within one minute',
      'CI builds the web app and a release APK'
    ],
    role: 'Designed and built the app, the astronomy code and its tests.',
    stack: ['Flutter', 'Dart', 'Material 3', 'GitHub Actions'],
    diagram: ['Date and city', 'Sun position', 'Prayer angles', 'Times in PKT'],
    repo: 'https://github.com/umair935/salah-times-flutter',
    live: 'https://umair935.github.io/salah-times-flutter/'
  },
  {
    slug: 'wifi-qr',
    title: 'Wi-Fi QR',
    area: 'mobile',
    year: '2026',
    kind: 'Personal project',
    summary: 'Flutter app for sharing Wi-Fi without reading out the password: create a QR code guests can scan with their camera, or scan one to save the network.',
    problem: 'Long Wi-Fi passwords get typed wrong, and writing them on paper is not secure.',
    solution: 'The app writes and reads the standard Wi-Fi QR format itself, including the escaping rules for special characters, and keeps saved networks only on the device.',
    features: [
      'QR codes for WPA, WEP and open networks, including hidden ones',
      'Live preview with password rule checks',
      'Camera scanner that saves networks',
      'Show, copy, edit or delete saved networks',
      'Parser accepts codes from other apps; 2,000 random networks round-trip in tests',
      'CI builds the web app and a release APK'
    ],
    role: 'Designed and built the app, the QR format code and its tests.',
    stack: ['Flutter', 'Dart', 'Material 3', 'GitHub Actions'],
    diagram: ['Network details', 'WIFI: string', 'QR code', 'Guest camera'],
    repo: 'https://github.com/umair935/wifi-qr-flutter',
    live: 'https://umair935.github.io/wifi-qr-flutter/'
  },
  {
    slug: 'docker-mcp-lite',
    title: 'docker-mcp-lite',
    area: 'cloud',
    year: '2026',
    kind: 'Personal project, open source',
    summary: 'A Model Context Protocol server that lets AI assistants such as Claude inspect Docker containers: list them, read logs, check health and resource usage. Read-only by default, with restarts only for containers you allow.',
    problem: 'When a container misbehaves, you end up copying docker ps, inspect and log output into a chat by hand. Giving an assistant full Docker access instead is risky, because the Docker socket can control the whole host.',
    solution: 'A small stdio MCP server with five narrow tools. It talks to the Docker Engine API over the Unix socket using only the Python standard library, hides environment values and secret-looking keys, caps log output, and refuses restarts unless the container is on an allowlist.',
    features: [
      'Tools for listing, inspecting, reading logs and checking CPU and memory of containers',
      'Restart tool gated by a name allowlist that IDs cannot bypass',
      'Environment values hidden; keys that look like passwords or tokens never shown',
      'MCP protocol version negotiation, tool annotations and clear tool errors',
      'No dependencies; runs with pipx or as a Docker image',
      'Tests against a fake Docker daemon, plus CI that runs every tool against a real daemon'
    ],
    role: 'Designed and built the server, the Docker API client, the test daemon and CI.',
    stack: ['Python', 'Docker', 'MCP', 'GitHub Actions'],
    diagram: ['AI assistant', 'MCP over stdio', 'docker-mcp-lite', 'Docker socket', 'Containers'],
    repo: 'https://github.com/umair935/docker-mcp-lite'
  },
  {
    slug: 'khata-split',
    title: 'Khata Split',
    area: 'mobile',
    year: '2026',
    kind: 'Personal project',
    summary: 'Offline Flutter app for splitting shared expenses with flatmates, on trips or at dinners in Pakistani rupees, showing who owes whom and the fewest payments that settle the group.',
    problem: 'Keeping a shared khata in a notebook or chat makes it hard to see who owes whom, and splitting amounts by hand leaves rounding gaps and arguments.',
    solution: 'Amounts are stored as whole paisa, every split method adds up exactly, and a settle-up step suggests at most n - 1 payments for n people. Payments can be recorded as they are made.',
    features: [
      'Groups with members; equal, exact-amount and percentage splits',
      'Live hint showing each share or what is left to assign',
      'Balances per person and minimal settle-up suggestions',
      'Swipe to delete with undo; members in use cannot be removed',
      'Works fully offline with local storage; light and dark themes',
      'Unit, storage and widget tests; CI builds the web app and a release APK'
    ],
    role: 'Designed and built the app, its splitting and settle-up logic and its tests.',
    stack: ['Flutter', 'Dart', 'Material 3', 'GitHub Actions'],
    diagram: ['Expenses', 'Split in paisa', 'Net balances', 'Settle-up payments'],
    repo: 'https://github.com/umair935/khata-split',
    live: 'https://umair935.github.io/khata-split/'
  },
  {
    slug: 'pingboard',
    title: 'Pingboard',
    area: 'cloud',
    year: '2026',
    kind: 'Personal project',
    summary: 'Self-hosted uptime monitor with a live status page, Prometheus metrics, a provisioned Grafana dashboard and alert rules. The whole stack starts with one docker compose command.',
    problem: 'Small teams and side projects need to know when a site or API goes down, but hosted monitors are paid or limited, and wiring Prometheus and Grafana by hand takes time.',
    solution: 'A small checker written with only the Python standard library probes each target on its own interval, keeps history in SQLite and exposes it as JSON, a status page and Prometheus metrics. Compose brings up Prometheus with alert rules and Grafana with the dashboard already provisioned.',
    features: [
      'One lightweight thread per target, each with its own interval and expected status code',
      'Status page with uptime, latency and the last 40 checks per target',
      'Prometheus /metrics endpoint plus TargetDown and HighLatency alert rules',
      'Grafana datasource and dashboard provisioned from files',
      'Non-root container with a healthcheck, image published to GHCR by GitHub Actions',
      'Unit tests run in CI on every push'
    ],
    role: 'Designed and built the whole project: checker, storage, HTTP server, monitoring stack, CI and documentation.',
    stack: ['Python', 'SQLite', 'Docker', 'Docker Compose', 'Prometheus', 'Grafana', 'GitHub Actions'],
    image: 'assets/img/projects/pingboard.webp',
    imageAlt: 'Pingboard status page showing three healthy services and one service that is down',
    diagram: ['targets.json', 'Pingboard checker', 'SQLite', '/metrics', 'Prometheus', 'Grafana'],
    repo: 'https://github.com/umair935/pingboard'
  },
  {
    slug: 'datapulse',
    title: 'DataPulse',
    area: 'cloud',
    year: '2026',
    kind: 'Personal project',
    summary: 'Containerized analytics ingestion stack: Nginx in front of a FastAPI service, a Redis queue, a background worker and PostgreSQL, hardened for production-style deployment.',
    problem: 'The starting stack crashed on boot, shipped 1.2 GB images, kept secrets in plain text, exposed the database to the host and ran as root.',
    solution: 'Healthchecks with ordered startup, slim multi-stage images, Docker secrets, an internal backend network with only Nginx published, and non-root containers. The worker parks malformed events instead of crashing and reconnects if Postgres drops.',
    features: [
      'POST /events queues to Redis and returns 202 immediately',
      'Worker persists events to PostgreSQL with retry and reconnect',
      'Images reduced from over 1.2 GB to about 200 MB each',
      'Database and cache unreachable from outside the internal network',
      'CI builds the full stack, posts an event and checks it reaches the database'
    ],
    role: 'Built and hardened the stack, wrote the worker and the CI smoke test.',
    stack: ['Docker', 'Docker Compose', 'FastAPI', 'Python', 'PostgreSQL', 'Redis', 'Nginx', 'GitHub Actions'],
    diagram: ['Client', 'Nginx', 'FastAPI', 'Redis queue', 'Worker', 'PostgreSQL'],
    repo: 'https://github.com/umair935/datapulse-docker'
  },
  {
    slug: 'ec2-vpc',
    title: 'Docker on AWS EC2',
    area: 'cloud',
    year: '2026',
    kind: 'Cloud project',
    summary: 'Deployed a Docker Compose application on EC2 inside a custom VPC with public and private subnets, security groups and Nginx as a reverse proxy, managed over SSH.',
    problem: 'Running containers on a default VPC with open ports is quick but leaves the application exposed and hard to reason about.',
    solution: 'A custom VPC separates public and private subnets. Security groups allow only the traffic each tier needs, and Nginx is the single public entry point in front of the containers.',
    features: [
      'Custom VPC with public and private subnets',
      'Security groups scoped per tier',
      'Nginx reverse proxy in front of the Compose services',
      'Server managed over SSH'
    ],
    role: 'Planned the network layout, provisioned the AWS resources and deployed the application.',
    stack: ['AWS EC2', 'AWS VPC', 'Docker', 'Docker Compose', 'Nginx', 'Linux', 'SSH'],
    diagram: ['Internet', 'Public subnet', 'Nginx on EC2', 'Docker Compose app', 'Private subnet'],
    note: 'No public repository.'
  },
  {
    slug: 's3-cloudfront',
    title: 'Static site on S3 and CloudFront',
    area: 'cloud',
    year: '2026',
    kind: 'Cloud project',
    summary: 'Hosted a static website on Amazon S3, served through CloudFront over HTTPS, with bucket policies and IAM-based access control configured in the AWS Console.',
    problem: 'A static site served straight from a public bucket has no HTTPS on a custom setup, no edge caching and a bucket open to everyone.',
    solution: 'CloudFront serves the site over HTTPS from edge locations while bucket policies and IAM control who can read and change the content.',
    features: [
      'S3 bucket for site files',
      'CloudFront distribution with HTTPS',
      'Bucket policy and IAM access control'
    ],
    role: 'Configured the bucket, distribution and access policies.',
    stack: ['AWS S3', 'AWS CloudFront', 'AWS IAM'],
    diagram: ['Visitor', 'CloudFront', 'S3 bucket'],
    note: 'Configured in the AWS Console. The Terraform version of this setup is the cloudfront-deploy-kit project.'
  },
  {
    slug: 'localjobguard',
    title: 'LocalJobGuard',
    area: 'cloud',
    year: '2026',
    kind: 'Team project, Information Security',
    summary: 'Local file-processing service built to stay available under abuse: strict size and time limits, fair queueing between small and large jobs, and cleanup of partial work after every failure.',
    problem: 'A service that processes uploaded files can be taken down by huge files, endless jobs or one client filling the queue.',
    solution: 'Every job runs in its own OS process with a hard time limit. Inputs are capped and validated, the queue reserves a slot for small jobs and limits each client, and partial output is removed after timeouts, cancellations, crashes and restarts.',
    features: [
      'Input, execution time and concurrency limits',
      'Two-lane queue so small jobs are never starved by large ones',
      'Per-client queue cap',
      'Cleanup of partial work, including recovery after a restart',
      'Test suite covering limits, timeouts, cancellation and restart cleanup'
    ],
    role: 'Built with two teammates as a three-person university project (Group 7).',
    stack: ['Python', 'Flask', 'pytest', 'GitHub Actions'],
    diagram: ['Upload', 'Validation', 'Fair queue', 'Worker process', 'Output or cleanup'],
    repo: 'https://github.com/umair935/LocalJobGuard'
  },
  {
    slug: 'devmatch',
    title: 'DevMatch',
    area: 'mobile',
    year: '2026',
    kind: 'Final year project, in progress',
    summary: 'AI-powered freelance marketplace app in Flutter that connects clients with developers.',
    problem: 'Clients struggle to find the right developer for a task, and developers struggle to stand out on crowded marketplaces.',
    solution: 'A marketplace app with client dashboards, task details, chat and developer profiles, built on Flutter and Firebase.',
    features: [
      'Client dashboard',
      'Task detail screens',
      'Chat between clients and developers',
      'Developer profiles'
    ],
    role: 'Developing the Flutter app as the final year project.',
    stack: ['Flutter', 'Dart', 'Firebase'],
    note: 'In development. The repository is private until the project is submitted.'
  },
  {
    slug: 'calculator',
    title: 'Calculator',
    area: 'mobile',
    year: '2026',
    kind: 'Personal project',
    summary: 'iOS-style calculator in Flutter with the calculation logic split into a separate, unit-tested engine.',
    problem: 'Simple calculators often crash on edge cases such as dividing by zero, pressing equals with no operator or chaining operations.',
    solution: 'All logic lives in a plain Dart engine with no Flutter dependency, covered by unit tests, while the UI only renders its state.',
    features: [
      'Chained operations, percent, sign toggle and backspace',
      'Division by zero shows Error instead of a wrong number',
      'Clean output with no floating-point noise',
      'Unit and widget tests run by GitHub Actions, which also builds the web version'
    ],
    role: 'Designed and built the app and its tests.',
    stack: ['Flutter', 'Dart', 'GitHub Actions'],
    image: 'assets/img/projects/calculator.webp',
    imageAlt: 'Calculator app with a dark keypad and orange operator keys',
    tall: true,
    repo: 'https://github.com/umair935/calculator-app'
  },
  {
    slug: 'dropout-predictor',
    title: 'Student Dropout Risk Predictor',
    area: 'data',
    year: '2026',
    kind: 'Machine learning project',
    summary: 'Dropout-risk pipeline trained on a synthetic dataset, comparing Logistic Regression, Random Forest and XGBoost, with a Streamlit dashboard to explore predictions.',
    problem: 'Universities often notice students at risk of dropping out too late to help.',
    solution: 'A classification pipeline compares three models on a synthetic student dataset, and a Streamlit dashboard shows the predicted risk.',
    features: [
      'Logistic Regression, Random Forest and XGBoost compared',
      'Streamlit dashboard for exploring predictions',
      'Synthetic dataset, so no real student data is used'
    ],
    role: 'Built the pipeline and the dashboard.',
    stack: ['Python', 'scikit-learn', 'XGBoost', 'Streamlit'],
    diagram: ['Synthetic data', 'Preprocessing', 'Model comparison', 'Streamlit dashboard'],
    note: 'Repository not public yet.'
  },
  {
    slug: 'tuf-network',
    title: 'TUF Campus Network',
    area: 'network',
    year: '2026',
    kind: 'Academic project, Computer Networks',
    summary: 'Dual-campus network for The University of Faisalabad designed in Cisco Packet Tracer, with departmental VLANs, OSPF between campuses, inter-VLAN routing and central DHCP and DNS.',
    problem: 'Two campuses with six departments each need segmented networks that still route to each other and share central services.',
    solution: 'Each campus has a Cisco 2911 router and 3560 core switch. VLANs separate departments, router-on-a-stick handles inter-VLAN routing, OSPF connects the campuses and a central server provides DHCP and DNS.',
    features: [
      'VLANs for Admin, IT, Labs, Library, Faculty and Students on each campus',
      '802.1Q trunking and router-on-a-stick inter-VLAN routing',
      'OSPF routing between campuses',
      'Centralized DHCP and DNS',
      'Full project report and Packet Tracer file in the repository'
    ],
    role: 'Designed and configured the topology and wrote the report for the 6th-semester Computer Networks course.',
    stack: ['Cisco Packet Tracer', 'VLANs', 'OSPF', 'DHCP', 'DNS'],
    image: 'assets/img/projects/tuf-amin.webp',
    imageAlt: 'Packet Tracer topology of the Amin campus network',
    gallery: [
      { src: 'assets/img/projects/tuf-saleem.webp', alt: 'Packet Tracer topology of the Saleem campus network' }
    ],
    repo: 'https://github.com/umair935/TUF-Network-Design'
  }
];

window.AREAS = { mobile: 'Mobile', cloud: 'Cloud & DevOps', backend: 'Web & backend', data: 'Data', network: 'Networking' };

// Skill groups. Each skill name that appears in a project's stack links to it.
window.SKILLS = [
  { group: 'Mobile', items: ['Flutter', 'Dart', 'Material 3', 'Firebase', 'Cloud Functions', 'REST APIs', 'State management', 'Clean architecture'] },
  { group: 'Cloud & DevOps', items: ['AWS EC2', 'AWS S3', 'AWS CloudFront', 'AWS IAM', 'AWS VPC', 'AWS Lambda', 'AWS SAM', 'Azure', 'Azure Container Apps', 'GCP', 'Cloud Run', 'Terraform', 'Docker', 'Docker Compose', 'Kubernetes', 'Helm', 'Argo CD', 'Nginx', 'Linux', 'Bash', 'SSH', 'GitHub Actions', 'Prometheus', 'Grafana', 'Trivy', 'CodeQL', 'Sigstore'] },
  { group: 'Backend & Data', items: ['Python', 'MCP', 'Ollama', 'FastAPI', 'Flask', 'SQLAlchemy', 'Alembic', 'PostgreSQL', 'Redis', 'SQLite', 'MySQL', 'Oracle SQL', 'scikit-learn', 'XGBoost', 'Streamlit', 'pytest'] },
  { group: 'Networking', items: ['Cisco Packet Tracer', 'VLANs', 'OSPF', 'DHCP', 'DNS', 'TCP/IP', 'Netmiko'] },
  { group: 'Web & tools', items: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'HTML & CSS', 'WordPress', 'Git & GitHub', 'C++'] }
];
