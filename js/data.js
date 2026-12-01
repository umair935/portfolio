// Single source of truth for projects, used by the work list, the
// project detail panel and the skill map.
window.PROJECTS = [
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
    repo: 'https://github.com/umair935/khata-split'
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
    note: 'Configured in the AWS Console. An infrastructure-as-code version with Terraform is in progress.'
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

window.AREAS = { mobile: 'Mobile', cloud: 'Cloud & DevOps', data: 'Data', network: 'Networking' };

// Skill groups. Each skill name that appears in a project's stack links to it.
window.SKILLS = [
  { group: 'Mobile', items: ['Flutter', 'Dart', 'Firebase', 'REST APIs', 'State management', 'Clean architecture'] },
  { group: 'Cloud & DevOps', items: ['AWS EC2', 'AWS S3', 'AWS CloudFront', 'AWS IAM', 'AWS VPC', 'Azure', 'GCP', 'Docker', 'Docker Compose', 'Nginx', 'Linux', 'Bash', 'SSH', 'GitHub Actions', 'Prometheus', 'Grafana'] },
  { group: 'Backend & Data', items: ['Python', 'MCP', 'FastAPI', 'Flask', 'PostgreSQL', 'Redis', 'SQLite', 'MySQL', 'Oracle SQL', 'scikit-learn', 'XGBoost', 'Streamlit', 'pytest'] },
  { group: 'Networking', items: ['Cisco Packet Tracer', 'VLANs', 'OSPF', 'DHCP', 'DNS', 'TCP/IP'] },
  { group: 'Web & tools', items: ['JavaScript', 'HTML & CSS', 'WordPress', 'Git & GitHub', 'C++'] }
];
