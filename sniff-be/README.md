# Sniff Application

## Quick Description
The **Sniff Application** is a web-based system developed using TypeScript, Express, NestJS and PostgreSQL. It allows users to search for pets available for adoption, register as a user, and contact pet owners. The platform provides secure authentication and role-based access to manage profiles and listings.

---

## Table of Contents
- [Prerequisites](#prerequisites)
- [Installation Guide](#installation-guide)
- [Configuration](#configuration)
- [Running the Project](#running-the-project)
- [Testing](#testing)
- [Directory Structure](#directory-structure)
- [Contribution Guidelines](#contribution-guidelines)
- [Branch Naming Conventions and Commit Message Guidelines](#branch-naming-conventions-and-commit-message-guidelines)

*Use [github-markdown-toc](https://github.com/ekalinin/github-markdown-toc) to automatically generate the Table of Contents.*

---

## Prerequisites
Ensure the following tools and software are installed on your machine before setting up the project:

- [Node.js](https://nodejs.org/en/) (v20.11.0) you can see in .nvmrc file
- [PostgreSQL](https://www.postgresql.org/)
- [Docker](https://www.docker.com/)
- [npm](https://www.npmjs.com/) for dependency management (v10.8.2)
- [NestJS](https://nestjs.com/)

---

# Installation Guide

Follow these steps to set up the project locally:

1. Clone the repository:
   ```bash
   git clone https://github.com/p1982/sniff-be.git
   cd sniff-be
   ```

2. Install dependencies:

```npm install```

3. Set up environment variables (see [Configuration](#configuration)).

4. Initialize the database and seed data:

```npm run seed```

5. Start the server:

```npm run dev```

# Configuration
You'll need to set up the following environment variables:

1. Create a .env file in the root directory of the project:

```touch .env```

2. Add the following environment variables:

```PORT=8000```
```HOST=localhost```
```DATABASE_URL=postgresql://username:password@localhost:5432/yourdatabase```
```SECRET_KEY=your_jwt_secret_key```

3. Alternatively, you can copy the example file and adjust it to your environment:

```cp .env.example .env```

# Running the Project
To run the project locally:

1. Start the development server:

```npm run dev```

2. Open the application at http://localhost:8000 in your browser or Postman.

# Testing

To run the test suite:

1. For unit tests:

```npm run test```

2. To run tests in watch mode:

```npm run test:watch```

# Directory Structure
A brief explanation of the most important folders in the project:

```
sniff-app/
│
├── src/                   # Source code for the application
    ├── animals/           # animals (routers, module services)
    ├── auth/              # auth (routers, module services)
    ├── config/            # Database configuration
    ├── middleware/        # role and auth middleware
    ├── repository/        # Database models
    └── user/              # user (routers, module services)
│
├── tests/                 # Test cases
    ├── unit/              # Unit tests
    └── integration/       # Integration tests
│
├── public/                # Public assets (images, static files)
├── docker/                # Docker-related configuration (e.g., Dockerfiles, docker-compose)
└── .env.example           # Example environment file
```

# Contribution Guidelines

We welcome contributions from the team! Follow these steps to work with the repository:

## Workflow:

1. **Create a new branch:**
   - Before starting your work, ensure your local `main` branch is up to date:
     ```bash
     git checkout main
     git pull origin main
     ```

   - Create a new branch from `main`:
     ```bash
     git checkout -b <branch-name>
     ```

   - The branch name should follow the [branch naming conventions](#branch-naming-convention).

2. **Make your changes:**
   - Make the necessary changes in your branch.
   - Once your changes are ready, commit them:
     ```bash
     git add .
     git commit -m "<commit-message>"
     ```
   - The commit message should follow the [commit naming conventions](#commit-naming-convention).

3. **Push your changes:**
   - Push your branch to the remote repository:
     ```bash
     git push origin <branch-name>
     ```

4. **Create a Pull Request:**
   - Once your branch is pushed, create a pull request (PR) to the `main` branch.
   - Be sure to assign reviewers from the team to review your PR.

5. **Address feedback:**
   - Address any feedback from the reviewers.
   - Once all feedback is resolved and approvals are obtained, the pull request can be merged.
   
---

## Branch Naming Convention:
- Use the following naming convention for branches:
  - ```feature/<short-description>```: For new features
  - ```bugfix/<short-description>```: For bug fixes
  - ```hotfix/<short-description>```: For urgent fixes

Examples:
```bash
feature/add-user-authentication
bugfix/fix-login-issue
```


create migration examples
npm run migration:generate -- -d src/config/data-source.ts src/migrations/MakeAttributesNullable

https://learnonstorageforimages.blob.core.windows.net/images/bspkycriwthizsyym5or.png
https://learnonstorageforimages.blob.core.windows.net/images/bxoktqufbvqifw8zxwsl.png
https://learnonstorageforimages.blob.core.windows.net/images/c7an9ksiy63yvmfnhsff.png
https://learnonstorageforimages.blob.core.windows.net/images/c7svrqy1bvyd4rjw3f90.png
https://learnonstorageforimages.blob.core.windows.net/images/ddkfbfpkdqmwx4esljcv.png
https://learnonstorageforimages.blob.core.windows.net/images/iaxuebxwjcuvhkoezhvh.png
https://learnonstorageforimages.blob.core.windows.net/images/icjvmd8musoyojquccfz.png - viter
https://learnonstorageforimages.blob.core.windows.net/images/idnqcpwdesurhlhp6jiw.png
https://learnonstorageforimages.blob.core.windows.net/images/Image_tx6ebg.png - background
https://learnonstorageforimages.blob.core.windows.net/images/nwb1nnwmnm0njnltepvi.png
https://learnonstorageforimages.blob.core.windows.net/images/ojqy58pcyihtz1qzxubi.png
https://learnonstorageforimages.blob.core.windows.net/images/ok1gbifzabtvlnk4h7la.png
https://learnonstorageforimages.blob.core.windows.net/images/Picture_g24gkb.png
https://learnonstorageforimages.blob.core.windows.net/images/Picture_iokblb.png
https://learnonstorageforimages.blob.core.windows.net/images/Picture_kzezow.png
https://learnonstorageforimages.blob.core.windows.net/images/Picture_qtkg5n.png
https://learnonstorageforimages.blob.core.windows.net/images/ulqcvyux9idwuwlwijzz.png
https://learnonstorageforimages.blob.core.windows.net/images/uvzrsfk6pufhdrkdpnod.png
https://learnonstorageforimages.blob.core.windows.net/images/wamxewuzadml0icclwo9.png