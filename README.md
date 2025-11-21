A complete passwordless authentication demo built with WebAuthn (FIDO2), Node.js, Docker, and GitHub Actions CI.
This project demonstrates modern identity security and a DevSecOps-aligned workflow, including security middleware, containerization, automated health checks, and clean CI/CD integration.

🚀 Project Overview

Passwords remain one of the weakest links in modern authentication. This project showcases a passwordless approach using passkeys built on WebAuthn, allowing users to authenticate with their device biometrics (FaceID, TouchID, Windows Hello, etc.).

This project was built as part of my exploration into strengthening identity flows in CI/CD environments. While working on a personal module, I realized how much complexity passwords add to codebases. This demo reflects that learning and provides a clean, secure, and scalable alternative.

🧩 Key Features
🔐 Passwordless Authentication (WebAuthn + Passkeys)

No passwords stored anywhere

No password resets

No credential rotation issues

Device-bound identity

FIDO2 compliant

🛡 Security Enhancements

Helmet.js for secure HTTP headers

Folder structure aligned with secure Node.js best practices

Strict JSON handling

Health endpoint for monitoring

🐳 Containerized with Docker

Includes production Dockerfile

Lightweight image

Exposes port 3000

Ready for container orchestration

Compose support included

⚙️ DevSecOps CI Pipeline

Fully configured GitHub Actions CI to:

Install dependencies

Spin up application

Run health checks

Fail pipeline if service is unhealthy

Align with modern DevSecOps testing workflows

📁 Project Structure
passwordless-auth/
│
├── server.js
├── package.json
├── Dockerfile
├── docker-compose.yml
├── README.md
│
├── public/
│   ├── index.html
│   └── app.js
│
└── .github/
    └── workflows/
        └── ci.yml

🏗 Tech Stack

Node.js / Express

WebAuthn (FIDO2)

Helmet.js

Docker & Docker Compose

GitHub Actions

HTML, JavaScript

🧪 Run the Application Locally
1. Install dependencies
npm install

2. Start the server
node server.js

3. Open the UI

Open in browser:

public/index.html

🐳 Run with Docker
Build the image
docker build -t passwordless-auth .

Run the container
docker run -p 3000:3000 passwordless-auth

Or use Docker Compose
docker-compose up --build


Server will be available on:

http://localhost:3000

🔍 Health Check

For CI/CD and monitoring:

GET /health → { "status": "ok" }


This endpoint is used in the GitHub Actions pipeline to validate successful deployments.

🔄 GitHub Actions CI Pipeline

Located under:

.github/workflows/ci.yml


The pipeline performs:

Node.js setup

Dependency installation

App boot test

Automated health probe

Failure handling for broken builds

This demonstrates real-world DevSecOps automation and “shift-left” application health validation.

🔐 Why Passwordless? (Context Behind This Project)

While rewriting an old authentication module, I realized that passwords introduce:

Unnecessary developer complexity

Endless validation rules

Reset flows and recovery risks

Hashing, salting, and storage overhead

A massive attack surface for brute force

This led me to rebuild the module using WebAuthn instead.
No secrets stored, no password issues, and significantly cleaner code.

This repo is the result of that journey.

🧭 Next Possible Upgrades

If you want to extend the project, here are production-grade enhancements:

MongoDB or PostgreSQL credential storage

Full WebAuthn attestation/verification layer

JWT session management

SAST (CodeQL/Semgrep) integration

Docker multi-stage build + non-root user

React UI

Nginx reverse proxy with CSP

Want any of these added? I can generate the full code + ZIP.

📜 License

MIT License (You may change this to any license you prefer)

⭐ If this project helped you, please star the repo!
