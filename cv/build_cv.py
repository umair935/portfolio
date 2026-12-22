"""Builds assets/Umair_Aslam_CV.pdf. Run from the repo root: python cv/build_cv.py (needs reportlab and the Carlito font)."""
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics as pm
from reportlab.pdfbase.ttfonts import TTFont
D="/usr/share/fonts/truetype/crosextra/Carlito-"
pm.registerFont(TTFont("R",D+"Regular.ttf"));pm.registerFont(TTFont("B",D+"Bold.ttf"))
P=[
("cloudfront-deploy-kit — Static Site Infrastructure as Code | Terraform, AWS S3, CloudFront, IAM, GitHub Actions","cloudfront-deploy-kit",
 "Wrote Terraform modules for a private S3 bucket behind CloudFront, deployed by GitHub Actions via OIDC with no stored AWS keys"),
("multicloud-run — One Container on Two Clouds | Terraform, GCP Cloud Run, Azure Container Apps, Docker","multicloud-run",
 "Wrote Terraform and a GitHub Actions workflow to ship one container image to Google Cloud Run and Azure Container Apps using OIDC"),
("devsecops-pipeline — Secure CI/CD Pipeline | GitHub Actions, Docker, Trivy, CodeQL, Cosign, Flask","devsecops-pipeline",
 "Built a pipeline that blocks builds on code, secret, dependency or image issues, then publishes a signed image to GHCR with an SBOM"),
("gitops-kind-lab — Kubernetes & GitOps Lab | Kubernetes, Helm, Argo CD, Docker","gitops-kind-lab",
 "Created a three-node local kind cluster where Argo CD syncs a Helm-packaged app from Git, with automated prune and self-heal"),
("aws-cost-bot — Daily AWS Bill on Telegram | Python, AWS Lambda, AWS SAM, IAM","aws-cost-bot",
 "Built a scheduled Lambda that sends daily AWS cost, month-end forecast and budget alerts to Telegram, with least-privilege IAM"),
("Pingboard — Self-Hosted Uptime Monitor | Python, Docker Compose, Prometheus, Grafana, SQLite","pingboard",
 "Built an uptime monitor with a live status page, Prometheus metrics, a ready-made Grafana dashboard and alert rules"),
("DataPulse — Containerized Analytics Stack | Docker Compose, FastAPI, PostgreSQL, Redis, Nginx","datapulse-docker",
 "Hardened a multi-tier stack with health checks, multi-stage images, Docker secrets, an internal network and non-root containers"),
("netops-toolkit — Cisco Config Auditor | Python, Netmiko, Cisco IOS, SSH","netops-toolkit",
 "Built a CLI that audits Cisco IOS configs against a 19-check hardening baseline, finds VLAN mistakes and backs up configs over SSH"),
("TaskFlow API — Team Task Management | Python, FastAPI, PostgreSQL, SQLAlchemy, Docker","taskflow-api",
 "Developed a REST API with JWT authentication, project roles, task filtering and Alembic migrations, tested in CI"),
("Ask Your Documents — Local RAG Application | Python, Ollama, SQLite, Docker Compose","ollama-rag-stack",
 "Built an app that answers questions about uploaded PDFs with page citations, using a language model running fully on the local machine"),
("CampusAttend — QR Attendance App | Flutter, Firebase, Cloud Functions, TypeScript","campus-attend",
 "Built an attendance app with QR codes that change every 15 seconds and are verified by a Cloud Function before attendance is saved"),
("DoseMate — Medicine Reminder for Android | Java, Room, AlarmManager","DoseMate-Android",
 "Built an offline Android app in English and Urdu with exact dose alarms, notification actions, refill warnings and weekly history"),
("ProjectBridge Pakistan — University–Industry Platform | Next.js, React, TypeScript, Tailwind CSS","projectbridge-pakistan",
 "Built a working demo where companies post problems and student teams solve them as Final Year Projects, with five user roles"),
]
C=[("Start Writing Prompts like a Pro","Google (via Coursera)","Dec 2026"),
("Supervised Learning with scikit-learn","DataCamp","Nov 2026"),
("DEV WEEKEND — Cloud & AI Bootcamp","AWS Student Builder Group, Quaid-i-Azam University","Jul 2026"),
("Technical Support Fundamentals","Google (via Coursera)","Jul 2026"),
("Successful Entrepreneur Training","Nestlé Youth Entrepreneurship Platform (Nestlé YEP)","Jun 2026"),
("Practical Live Bug Bounty & Pentesting Workshop","Center for Cyber Security & Digital Forensics (CCSDF)","May 2026")]
P={p[1]:p for p in P}
G="https://github.com/umair935/"
P['cloudfront-deploy-kit']=("cloudfront-deploy-kit — Static Site on AWS (Learning Project) | Terraform, AWS S3, CloudFront, GitHub Actions","cloudfront-deploy-kit","Learning Terraform through a setup for a private S3 bucket behind CloudFront, with a GitHub Actions deploy workflow using OIDC")
P['multicloud-run']=("multicloud-run — One Container on Two Clouds (Learning Project) | Terraform, GCP Cloud Run, Azure, Docker","multicloud-run","Learning multi-cloud deployment with Terraform and GitHub Actions for Google Cloud Run and Azure Container Apps")
P['gitops-kind-lab']=("gitops-kind-lab — Kubernetes & GitOps Lab (Learning Project) | Kubernetes, Helm, Argo CD, Docker","gitops-kind-lab","Learning Kubernetes on a three-node local kind cluster where Argo CD syncs a Helm-packaged app from Git")
order=['devsecops-pipeline','aws-cost-bot','pingboard','datapulse-docker','netops-toolkit','taskflow-api','ollama-rag-stack','campus-attend','DoseMate-Android','projectbridge-pakistan','cloudfront-deploy-kit','multicloud-run','gitops-kind-lab']
assert set(order)==set(P)
OLD=[
("Dockerized App Deployment on AWS EC2 — Custom VPC | AWS EC2, VPC, Docker, Nginx",None,"Deployed a Docker Compose app on EC2 inside a custom VPC (public/private subnets, security groups) with Nginx as reverse proxy, managed over SSH"),
("Static Website Hosting on AWS — S3 + CloudFront | AWS S3, CloudFront, IAM",None,"Hosted a static website on S3 served through CloudFront over HTTPS, with bucket policies and IAM-based access control configured via the AWS Console"),
("DevMatch — AI-Powered Freelance Marketplace (Final Year Project) | Flutter, Dart, Firebase",None,"Developing a Flutter marketplace app with client dashboard, task detail, chat, and developer profile screens"),
("TUF-Network-Design — Campus Network Design | Cisco Packet Tracer","TUF-Network-Design","Designed a dual-campus network in Cisco Packet Tracer, configuring VLANs, OSPF routing, DHCP, and DNS on Cisco routers and switches (6th-semester Computer Networks project)"),
("Student Dropout Risk Predictor — ML Application | Python, Scikit-learn, XGBoost, Streamlit","student-dropout-predictor","Built a dropout-risk pipeline on a synthetic dataset (Logistic Regression, Random Forest, XGBoost) with a Streamlit dashboard")]
SUM="IT professional and developer with hands-on experience in Flutter mobile development and cloud infrastructure. Currently a Cloud Intern working with AWS, Azure, and GCP; completed internships in enterprise IT and cross-platform app development, and has delivered freelance web and app projects since 2024. Final-year BSIT student building toward a Cloud/DevOps engineering career."
EDU="""B The University of Faisalabad — Faisalabad, PK
T Bachelor of Science in Information Technology (Final Year) — 2023 – 2027
- Relevant coursework: Computer Networks, Database Systems, Python and C++ Programming, Mobile Application Development
- Applying academic concepts directly through internships, freelance work, and personal projects in Flutter, cloud, and networking alongside the degree
- Class Representative (BSIT); Member, IEEE Student Chapter; Active Member, IT Society"""
EXP="""B Cloud Intern
T HashX Ltd. — Remote (Part-time) — Apr 2026 – Present
- Apply Linux, Docker, and AWS skills to real-world cloud tasks in a remote internship
- Provision and configure cloud resources across AWS, Azure, and GCP environments
B Flutter Developer Intern
T Klash (Private) Limited — Faisalabad, PK (Hybrid) — 30 Jul 2026 – 22 Sep 2026
- Worked on the company's app project, contributing to both UI screens and backend development
- Developed cross-platform mobile app features with Flutter and Dart, applying clean architecture and state management
- Integrated Firebase (Auth, Firestore, Storage, Push Notifications) and REST APIs; used Git/GitHub and code reviews
B IT Intern
T Ibrahim Fibres Ltd. (Head Office) — Faisalabad, PK (On-site, 9 AM – 5 PM) — 10 Aug 2026 – 22 Sep 2026
- Rotated across Networking, Oracle SQL databases, ERP, Network Security, Data Center Infrastructure, and IT Operations
- Gained hands-on experience with network configuration and database work in a corporate IT department
B Information Technology Intern
T Systems Limited — Faisalabad, PK (On-site) — Aug 2025 – Sep 2025
- Developed mobile app features in Flutter and Dart with responsive, UI/UX-focused screens
- Integrated Firebase Authentication and database services; assisted with bug fixing and performance optimization
B Freelance Web & App Developer
T Self-Employed — Faisalabad, PK — Jan 2024 – Present
- Built websites and small-business apps; implemented basic cloud solutions
- Assisted clients with UI/UX improvements and app deployment"""
SK=[("Cloud & DevOps:","AWS (EC2, S3, IAM, VPC), Azure, GCP, Linux, Bash, Docker, Docker Compose, Containerization, Virtualization, Nginx, SSH"),
("Development:","Flutter, Dart, Firebase, Python, JavaScript, REST APIs"),("Databases & Tools:","MySQL, Oracle SQL, Git & GitHub"),
("Networking:","Cisco router/switch configuration, VLANs, OSPF, TCP/IP, DHCP, DNS"),
("Currently Learning:","Terraform, Kubernetes, Helm, GitHub Actions, Prometheus, Grafana, FastAPI, PostgreSQL"),("Languages:","English, Urdu")]
c=canvas.Canvas("assets/Umair_Aslam_CV.pdf",pagesize=(612,792));c.setTitle("Umair Aslam — CV");c.setAuthor("Umair Aslam")
W=pm.stringWidth
def split(t,f,w):
    out=[];cur=""
    for x in t.split():
        n=(cur+" "+x).strip()
        if W(n,f,9)>w+2: out.append(cur);cur=x
        else: cur=n
    return out+[cur]
def put(x,yb,t,f="R",w=528):
    o=c.beginText(x,yb);o.setFont(f,9);e=W(t,f,9)-w
    if e>0:o.setWordSpace(-e/t.count(" "))
    o.textOut(t);o.setWordSpace(0);c.drawText(o)
def link(x,yb,t,u):
    w=W(t,"R",9);c.setFillColorRGB(.019608,.388235,.756863);c.setStrokeColorRGB(.019608,.388235,.756863)
    c.setLineWidth(.5);put(x,yb,t);c.line(x,yb-1.125,x+w,yb-1.125);c.linkURL(u,(x,yb-2,x+w,yb+9));c.setFillGray(0);c.setStrokeGray(0);return x+w
y=0   # block bottom of the last printed row
def page():
    global y
    c.showPage();y=792-42
def need(h):
    if y-h<38: page()
def row(t,f="R",x=42,w=528):
    global y
    for l in split(t,f,w): y-=11;put(x,y+2,l,f,w)
def bullet(t):
    put(53,y-9,"•");row(t,"R",64,506)
def head(t,h=40):
    global y
    if y-17-h<38: page();y+=17-11
    y-=17;c.setFont("B",10);c.drawString(42,y+2,t);c.setLineWidth(.6);c.setLineCap(1);c.line(42,y-1.6,570,y-1.6);y-=2.5+1.6-1.6
    y=y+2.5-1.6-13.5+11
def block(s):
    for l in s.split("\n"):
        k,t=l[0],l[2:]
        bullet(t) if k=="-" else row(t,"B" if k=="B" else "R")
c.setFont("B",18);c.drawCentredString(306,742,"Umair Aslam");c.setFont("R",9)
c.drawCentredString(306,730,"+92 323 6075607  |  umairanxari935@gmail.com  |  Faisalabad, PK")
x=249.4116
for i,(t,u) in enumerate([("LinkedIn","https://linkedin.com/in/umair-aslam935"),("GitHub","https://github.com/umair935"),("Portfolio","https://umair935-portfolio.vercel.app/#home")]):
    x=link(x,719,t,u)
    if i<2: put(x,719,"  |  ");x+=W("  |  ","R",9)
y=717
head("PROFESSIONAL SUMMARY");row(SUM)
head("EDUCATION");block(EDU)
head("EXPERIENCE");block(EXP)
head("PROJECTS")
for t,r,b in OLD+[P[k] for k in order]:
    assert W(t,"B",9)<=492,(W(t,"B",9),t)
    need(11+11*len(split(b,"R",506)));row(t,"B")
    if r: link(570-W("GitHub","R",9),y+2,"GitHub",G+r)
    bullet(b)
head("PUBLICATIONS",60)
c.setFont("R",9);c.drawRightString(570,y-9,"Dec 2026")
row("ProjectBridge: A Skill-Matched, IP-Aware Platform for University–Industry Final Year Project Collaboration in Pakistan","B",42,475)
y-=11;a="Umair Aslam (sole author)  |  Preprint, Zenodo  |  ";c.setFont("R",9);c.drawString(42,y+2,a)
link(42+W(a,"R",9),y+2,"doi.org/10.5281/zenodo.25505229","https://doi.org/10.5281/zenodo.25505229")
bullet("Proposes a platform design with skill-based project matching and an IP and revenue agreement model, with a working public demo")
head("TECHNICAL SKILLS",70)
for a,b in SK:
    y-=11;put(42,y+2,a,"B");put(42+W(a+" ","B",9),y+2,b)
head("CERTIFICATIONS",70)
for n,o,d in C:
    y-=11;put(42,y+2,n,"B");c.setFont("R",9);c.drawString(42+W(n,"B",9),y+2,"  |  "+o);c.drawRightString(570,y+2,d)
c.save();print("end",y)
