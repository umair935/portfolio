"""Builds assets/Umair_Aslam_CV.pdf. Run: python cv/build_cv.py (needs reportlab and the Carlito font)."""
from reportlab.lib.pagesizes import letter
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.lib.utils import simpleSplit
import sys

FONT_DIR = "/usr/share/fonts/truetype/crosextra/"
pdfmetrics.registerFont(TTFont("Carlito", FONT_DIR + "Carlito-Regular.ttf"))
pdfmetrics.registerFont(TTFont("Carlito-Bold", FONT_DIR + "Carlito-Bold.ttf"))

W, H = letter
LEFT = 42
RIGHT = W - 42
BODY = 9
LEAD = 11
SECTION_GAP = float(sys.argv[2]) if len(sys.argv) > 2 else 1.5

SUMMARY = ("IT professional and developer with hands-on experience in Flutter mobile development and cloud infrastructure. "
           "Completed internships in cloud operations (AWS, Azure, GCP), enterprise IT, and cross-platform app development, "
           "and has delivered freelance web and app projects since 2024. Final-year BSIT student building toward a Cloud/DevOps engineering career.")

EDUCATION = [
    ("bold", "The University of Faisalabad — Faisalabad, PK"),
    ("text", "Bachelor of Science in Information Technology (Final Year) — 2023 – 2027"),
    ("bullet", "Relevant coursework: Computer Networks, Database Systems, Python and C++ Programming, Mobile Application Development"),
    ("bullet", "Applying academic concepts directly through internships, freelance work, and personal projects in Flutter, cloud, and networking alongside the degree"),
]

EXPERIENCE = [
    ("bold", "Cloud Intern"),
    ("text", "HashX Ltd. — Remote (Part-time) — Apr 2026 – Present"),
    ("bullet", "Apply Linux, Docker, and AWS skills to real-world cloud tasks in a remote internship"),
    ("bullet", "Provision and configure cloud resources across AWS, Azure, and GCP environments"),
    ("bold", "Flutter Developer Intern"),
    ("text", "Klash (Private) Limited — Faisalabad, PK (Hybrid) — 30 Jul 2026 – 22 Sep 2026"),
    ("bullet", "Developed cross-platform mobile app features with Flutter and Dart, applying clean architecture and state management"),
    ("bullet", "Integrated Firebase (Auth, Firestore, Storage, Push Notifications) and REST APIs; used Git/GitHub and code reviews"),
    ("bold", "IT Intern"),
    ("text", "Ibrahim Fibres Ltd. (Head Office) — Faisalabad, PK (On-site, 9 AM – 5 PM) — 10 Aug 2026 – 22 Sep 2026"),
    ("bullet", "Rotated across Networking, Oracle SQL databases, ERP, Network Security, Data Center Infrastructure, and IT Operations"),
    ("bullet", "Gained hands-on experience with network configuration and database work in a corporate IT department"),
    ("bold", "Flutter Developer Intern"),
    ("text", "Systems Limited — Faisalabad, PK (On-site) — Aug 2025 – Sep 2025"),
    ("bullet", "Developed mobile app features in Flutter and Dart with responsive, UI/UX-focused screens"),
    ("bullet", "Integrated Firebase Authentication and database services; assisted with bug fixing and performance optimization"),
    ("bold", "Freelance Web & App Developer"),
    ("text", "Self-Employed — Faisalabad, PK — Jan 2024 – Present"),
    ("bullet", "Built websites and small-business apps; implemented basic cloud solutions"),
    ("bullet", "Assisted clients with UI/UX improvements and app deployment"),
]

PROJECTS = [
    # Added: projects published on GitHub
    ("bold", "Pingboard — Self-Hosted Uptime Monitor | Python, Docker, Prometheus, Grafana, GitHub Actions"),
    ("bullet", "Built a Dockerized uptime monitor with a status page, Prometheus metrics, Grafana dashboard and alert rules; CI publishes to GHCR"),
    ("bold", "DataPulse — Containerized Analytics Stack | Docker Compose, FastAPI, PostgreSQL, Redis, Nginx"),
    ("bullet", "Hardened a multi-tier stack with healthchecks, multi-stage images, Docker secrets, an internal network and non-root containers"),
    # Original projects
    ("bold", "Dockerized App Deployment on AWS EC2 — Custom VPC | AWS EC2, VPC, Docker, Nginx"),
    ("bullet", "Deployed a Docker Compose app on EC2 inside a custom VPC (public/private subnets, security groups) with Nginx as reverse proxy, managed over SSH"),
    ("bold", "Static Website Hosting on AWS — S3 + CloudFront | AWS S3, CloudFront, IAM"),
    ("bullet", "Hosted a static website on S3 served through CloudFront over HTTPS, with bucket policies and IAM-based access control configured via the AWS Console"),
    ("bold", "DevMatch — AI-Powered Freelance Marketplace (Final Year Project) | Flutter, Dart, Firebase"),
    ("bullet", "Developing a Flutter marketplace app with client dashboard, task detail, chat, and developer profile screens"),
    ("bold", "TUF-Network-Design — Campus Network Design | Cisco Packet Tracer"),
    ("bullet", "Designed a dual-campus network in Cisco Packet Tracer, configuring VLANs, OSPF routing, DHCP, and DNS on Cisco routers and switches (6th-semester Computer Networks project)"),
    ("bold", "Student Dropout Risk Predictor — ML Application | Python, Scikit-learn, XGBoost, Streamlit"),
    ("bullet", "Built a dropout-risk pipeline on a synthetic dataset (Logistic Regression, Random Forest, XGBoost) with a Streamlit dashboard"),
]

SKILLS = [
    ("Cloud & DevOps:", "AWS (EC2, S3, IAM, VPC), Azure, GCP, Linux, Bash, Docker, Docker Compose, Containerization, Virtualization, Nginx, SSH"),
    ("Development:", "Flutter, Dart, Firebase, Python, JavaScript, REST APIs"),
    ("Databases & Tools:", "MySQL, Oracle SQL, Git & GitHub"),
    ("Networking:", "Cisco router/switch configuration, VLANs, OSPF, TCP/IP, DHCP, DNS"),
    ("Languages:", "English, Urdu"),
]

CERTS = [
    ("Supervised Learning with scikit-learn", "DataCamp", "Nov 2026"),
    ("DEV WEEKEND — Cloud & AI Bootcamp", "AWS Student Builder Group, Quaid-i-Azam University", "Jul 2026"),
    ("Technical Support Fundamentals", "Google (via Coursera)", "Jul 2026"),
    ("Practical Live Bug Bounty & Pentesting Workshop", "Center for Cyber Security & Digital Forensics (CCSDF)", "May 2026"),
]


class Doc:
    def __init__(self, path):
        self.c = canvas.Canvas(path, pagesize=letter)
        self.c.setTitle("Umair Aslam — CV")
        self.c.setAuthor("Umair Aslam")
        self.y = H - 36.5  # top of first line, matching the original layout

    def line(self, text, font="Carlito", size=BODY, x=LEFT, lead=LEAD):
        self.c.setFont(font, size)
        self.c.drawString(x, self.y - size * .8, text)
        self.y -= lead

    def wrap(self, text, font, x, first_prefix=None, indent=0):
        width = RIGHT - x - indent
        lines = simpleSplit(text, font, BODY, width)
        for i, ln in enumerate(lines):
            if i == 0 and first_prefix:
                self.c.setFont(font, BODY)
                self.c.drawString(x, self.y - BODY * .8, first_prefix)
            self.line(ln, font, x=x + indent)

    def heading(self, text):
        self.y -= SECTION_GAP
        self.c.setFont("Carlito-Bold", 10)
        self.c.drawString(LEFT, self.y - 8, text)
        self.y -= 11
        self.c.setLineWidth(.6)
        self.c.line(LEFT, self.y, RIGHT, self.y)
        self.y -= 3.3

    def items(self, rows):
        for kind, text in rows:
            if kind == "bold":
                self.wrap(text, "Carlito-Bold", LEFT)
            elif kind == "text":
                self.wrap(text, "Carlito", LEFT)
            else:
                self.wrap(text, "Carlito", LEFT + 11, first_prefix="•", indent=11)

    def build(self):
        c = self.c
        c.setFont("Carlito-Bold", 18)
        c.drawCentredString(W / 2, self.y - 14.5, "Umair Aslam")
        self.y -= 18.7
        c.setFont("Carlito", BODY)
        c.drawCentredString(W / 2, self.y - 7.2, "+92 323 6075607  |  umairanxari935@gmail.com  |  Faisalabad, PK")
        self.y -= 11
        links = [("LinkedIn", "https://linkedin.com/in/umair-aslam935"), ("GitHub", "https://github.com/umair935"),
                 ("Portfolio", "https://umair935-portfolio.vercel.app")]
        sep = "  |  "
        total = sum(pdfmetrics.stringWidth(t, "Carlito", BODY) for t, _ in links) + 2 * pdfmetrics.stringWidth(sep, "Carlito", BODY)
        x = W / 2 - total / 2
        base = self.y - 7.2
        for i, (t, url) in enumerate(links):
            w = pdfmetrics.stringWidth(t, "Carlito", BODY)
            c.setFillColorRGB(0.07, 0.33, 0.8)
            c.drawString(x, base, t)
            c.setStrokeColorRGB(0.07, 0.33, 0.8)
            c.setLineWidth(.5)
            c.line(x, base - 1.2, x + w, base - 1.2)
            c.setStrokeColorRGB(0, 0, 0)
            c.linkURL(url, (x, base - 2, x + w, base + 8), relative=0)
            c.setFillColorRGB(0, 0, 0)
            x += w
            if i < len(links) - 1:
                c.drawString(x, base, sep)
                x += pdfmetrics.stringWidth(sep, "Carlito", BODY)
        self.y -= 11

        self.heading("PROFESSIONAL SUMMARY")
        self.wrap(SUMMARY, "Carlito", LEFT)
        self.heading("EDUCATION")
        self.items(EDUCATION)
        self.heading("EXPERIENCE")
        self.items(EXPERIENCE)
        self.heading("PROJECTS")
        self.items(PROJECTS)
        self.heading("TECHNICAL SKILLS")
        for label, value in SKILLS:
            lw = pdfmetrics.stringWidth(label + " ", "Carlito-Bold", BODY)
            lines = simpleSplit(value, "Carlito", BODY, RIGHT - LEFT - lw)
            c.setFont("Carlito-Bold", BODY)
            c.drawString(LEFT, self.y - BODY * .8, label)
            for i, ln in enumerate(lines):
                self.line(ln, x=LEFT + (lw if i == 0 else 0))
        self.heading("CERTIFICATIONS")
        for name, issuer, date in CERTS:
            c.setFont("Carlito-Bold", BODY)
            c.drawString(LEFT, self.y - BODY * .8, name)
            nw = pdfmetrics.stringWidth(name, "Carlito-Bold", BODY)
            c.setFont("Carlito", BODY)
            c.drawString(LEFT + nw, self.y - BODY * .8, "  |  " + issuer)
            c.drawRightString(RIGHT, self.y - BODY * .8, date)
            self.y -= LEAD
        bottom = self.y
        c.save()
        return bottom


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "assets/Umair_Aslam_CV.pdf"
    bottom = Doc(out).build()
    print(f"lowest text baseline area ends at y={bottom:.1f}pt (page bottom is 0; keep above ~28)")
