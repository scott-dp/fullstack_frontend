# CheckMate Frontend

CheckMate is a full-stack application developed with Vue.js and Spring Boot. The project was developed as the final assessment in the course IDATT2105 Fullstack-Applikasjonsutvikling for the spring semester of 2026 at NTNU.

The frontend in this repository is the Vue.js client for the platform. It provides the user interface for food-safety and alcohol-compliance workflows across restaurants, bars, and cafes, and communicates with the backend API in the companion repository: [fullstack_backend](https://github.com/scott-dp/fullstack_backend).

## What The Project Does

CheckMate is designed to help hospitality businesses structure and document internal control work across two main domains:

- `IK-Mat` for food-safety and hygiene follow-up
- `IK-Alkohol` for alcohol-related compliance and responsible service

The application supports day-to-day operational work as well as management and oversight. Core functionality includes:

- Secure login: users can securely register, log in, verify their email, sign in with a one-time code, and update account details.
- Internationalization: the application supports English, Norwegian, Spanish, Nepali, and Urdu.
- Role-based access: staff, managers, admins, and a global superadmin see different parts of the system based on their responsibilities.
- Routines and checklists: organizations can manage routines, complete checklists, and review checklist history.
- Temperature logging: staff can record temperature readings and managers can follow up on alerts and trends.
- Deviations and alcohol incidents: incidents can be reported, assigned, commented on, and followed through to resolution.
- Suppliers, deliveries, and traceability: the system supports supplier registration, delivery tracking, and traceability searches.
- Dishes, ingredients, and allergen management: ingredients can be connected to allergens, dishes can derive allergen information, and allergen sheets can be generated.
- Training: managers can maintain training templates, assign training to employees, and employees can follow their own training progress.
- Alcohol license follow-up: the frontend includes dedicated views for alcohol license information and conditions.
- Admin functionality: organization admins can manage users, invites, and administrative oversight inside their own organization.
- Superadmin functionality: a superadmin can create organizations, invite organization admins, and manage the platform at a global level.

## Repository Link

- Backend repository: [fullstack_backend](https://github.com/scott-dp/fullstack_backend)

## Tech Stack

- Vue 3
- TypeScript
- Vite
- Vue Router
- Pinia
- Vue I18n
- Vitest and Testing Library
- Cypress

## Local Development

### Prerequisites

- Node.js 22 or newer
- npm
- A running backend API from [fullstack_backend](https://github.com/scott-dp/fullstack_backend)

### Environment Variables

Create a local environment file if needed:

```env
VITE_API_BASE_URL=http://localhost:8080
```

An example is included in [.env.example](C:\Users\scott\Documents\data\6.semester\fullstack\frivillig\frontend\fullstack\.env.example).

### Install Dependencies

```bash
npm ci
```

### Run The Frontend

```bash
npm run dev
```

The development server runs on `http://localhost:5173` by default.

### Build The Frontend

```bash
npm run build
```

### Preview The Production Build

```bash
npm run preview
```

## Testing

### Unit Tests

```bash
npm run test
```

### Unit Tests With Coverage

```bash
npm run test:coverage
```

### End-To-End Tests

```bash
npm run cy:run
```

For interactive Cypress:

```bash
npm run cy:open
```

## Deployment To The VM

The production frontend is deployed to a VM through GitHub Actions CD and a self-hosted runner.
The deployed app can be found at https://idatt2105-20.idi.ntnu.no/

### Deployment Flow

1. A push to the `master` branch triggers [.github/workflows/cd.yml](C:\Users\scott\Documents\data\6.semester\fullstack\frivillig\frontend\fullstack\.github\workflows\cd.yml).
2. The workflow runs on a GitHub self-hosted runner located on the VM.
3. The runner calls `/home/student/deployment/deploy.sh`.
4. On the VM, the frontend is built and deployed as static files served by Nginx.

Here is the deploy.sh script:
```bash
#!/bin/bash
set -e

LOCKFILE="/tmp/production-deploy.lock"
DEPLOY_DIR="/home/student/deployment"
ENV_FILE="$DEPLOY_DIR/.env"
NGINX_DIR="$DEPLOY_DIR/nginx"
HTTP_TEMPLATE="$NGINX_DIR/default-http.conf.template"
HTTPS_TEMPLATE="$NGINX_DIR/default-https.conf.template"
ACTIVE_CONF="$NGINX_DIR/default.conf"

exec 9>"$LOCKFILE"
echo "Waiting for deployment lock..."
flock 9
echo "Lock acquired."

if [ -f "$ENV_FILE" ]; then
  set -a
  # shellcheck disable=SC1090
  . "$ENV_FILE"
  set +a
fi

: "${CHECKMATE_DOMAIN:?CHECKMATE_DOMAIN must be set in $ENV_FILE}"

mkdir -p "$DEPLOY_DIR/certbot/www" "$DEPLOY_DIR/certbot/conf"

if [ -f "$DEPLOY_DIR/certbot/conf/live/$CHECKMATE_DOMAIN/fullchain.pem" ] && \
   [ -f "$DEPLOY_DIR/certbot/conf/live/$CHECKMATE_DOMAIN/privkey.pem" ]; then
  echo "Using HTTPS Nginx config for $CHECKMATE_DOMAIN..."
  sed "s/__CHECKMATE_DOMAIN__/$CHECKMATE_DOMAIN/g" "$HTTPS_TEMPLATE" > "$ACTIVE_CONF"
else
  echo "TLS certificate not found for $CHECKMATE_DOMAIN. Using HTTP-only Nginx config."
  sed "s/__CHECKMATE_DOMAIN__/$CHECKMATE_DOMAIN/g" "$HTTP_TEMPLATE" > "$ACTIVE_CONF"
fi

echo "Updating backend..."
cd ~/deployment/fullstack_backend
git fetch origin
git reset --hard origin/master

echo "Updating frontend..."
cd ~/deployment/fullstack_frontend
git fetch origin
git reset --hard origin/master

echo "Rebuilding and restarting..."
cd "$DEPLOY_DIR"
docker-compose down || true
docker-compose up -d --build

echo "Deployment complete."
```
Here is the docker compose script
```yml
services:
  db:
    image: mysql:8
    restart: unless-stopped
    environment:
      MYSQL_ROOT_PASSWORD: REDACTED
      MYSQL_DATABASE: REDACTED
      MYSQL_USER: REDACTED
      MYSQL_PASSWORD: REDACTED
    volumes:
      - db_data:/var/lib/mysql

  backend:
    build: ./fullstack_backend
    restart: unless-stopped
    depends_on:
      - db
    environment:
      SPRING_DATASOURCE_URL: jdbc:mysql://db:3306/myapp?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
      SPRING_DATASOURCE_USERNAME: REDACTED
      SPRING_DATASOURCE_PASSWORD: REDACTED
      KRISEFIKSER_EMAIL_PASSWORD: REDACTED
      JWT_SECRET: REDACTED
      APP_FRONTEND_URL: https://${CHECKMATE_DOMAIN}
      APP_COOKIE_SECURE: "true"
      SPRING_PROFILES_ACTIVE: prod

  nginx:
    build:
      context: .
      dockerfile: nginx/Dockerfile
    restart: unless-stopped
    depends_on:
      - backend
    volumes:
      - ./certbot/www:/var/www/certbot
      - ./certbot/conf:/etc/letsencrypt:ro
    ports:
      - "80:80"
      - "443:443"

  certbot:
    image: certbot/certbot:latest
    profiles:
      - certbot
    volumes:
      - ./certbot/www:/var/www/certbot
      - ./certbot/conf:/etc/letsencrypt

volumes:
  db_data:
```

### CI

Pull requests trigger [.github/workflows/ci.yml](C:\Users\scott\Documents\data\6.semester\fullstack\frivillig\frontend\fullstack\.github\workflows\ci.yml), which:

- installs dependencies
- runs unit tests with coverage
- builds the frontend
- runs Cypress end-to-end tests
- uploads coverage and Cypress artifacts

### Production Serving

The production frontend is served through Nginx on the VM. In the project deployment setup, Nginx is responsible for serving the built Vue application and routing frontend traffic in production.

## Pages And Modules

The frontend contains views for:

- landing page and authentication
- dashboard and notifications
- routines, checklists, and checklist history
- temperature logs
- deviations and alcohol incidents
- suppliers, deliveries, and traceability search
- dishes, ingredients, and allergen sheet
- training templates, training assignment, and my training
- alcohol license views
- organization admin views
- superadmin dashboard

## Database Context

The frontend does not connect directly to the database, but it is built to work with the backend database setup:

- MySQL in production
- H2 in-memory database in development
- H2 in-memory database in tests

Those details are configured in the backend repository and documented in the backend README.

## Credentials

The given staff, manager and admin accounts belong to the organization Everest Fusion & Sushi

Staff user credentials:
 - Username: staff
 - Password: staff123

Manager user credentials:
 - Username: manager
 - Password: manager123

Admin user credentials:
 - Username: admin
 - Password: admin123

The only superadmin account credentials:
 - Username: superadmin
 - Password: superadmin123

## System Architecture

![system architecture](image.png)
