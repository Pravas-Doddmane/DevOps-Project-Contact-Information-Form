# DevOps Project - Contact Information Form

This project is a small full-stack Node.js application that collects contact details through a web form and displays the submitted information back to the user.

The application includes:

- A backend built with Node.js and Express
- A frontend built with static HTML and CSS
- Docker support for containerized execution
- Kubernetes manifests for deployment with Minikube
- Jenkins-friendly commands for simple automation on Windows

Repository: [Pravas-Doddmane/DevOps-Project-Contact-Information-Form](https://github.com/Pravas-Doddmane/DevOps-Project-Contact-Information-Form)

## Project Flow

1. The user opens the contact information form in the browser.
2. The frontend form sends a `POST` request to `/submit`.
3. The Express backend receives the form data.
4. The backend returns a formatted HTML response showing the submitted details.

## Technologies Used

- Node.js
- Express.js
- body-parser
- HTML5
- CSS3
- Docker
- Kubernetes
- Minikube
- Jenkins

## Project Structure

```text
.
|-- backend
|   |-- package.json
|   |-- package-lock.json
|   `-- server.js
|-- frontend
|   `-- index.html
|-- k8s
|   |-- deployment.yaml
|   `-- service.yaml
|-- Dockerfile
`-- README.md
```

## What Each Part Does

- `backend/server.js`
  Runs the Express server on port `3000`, serves the frontend, and handles form submission.

- `frontend/index.html`
  Contains the contact information form UI.

- `Dockerfile`
  Builds a Docker image for the application.

- `k8s/deployment.yaml`
  Creates a Kubernetes Deployment for the app.

- `k8s/service.yaml`
  Exposes the app through a Kubernetes NodePort service on port `30008`.

## Default Port

The application runs on:

```text
http://localhost:3000
```

## Prerequisites

Depending on how you want to run the project, install the following:

- Node.js 18 or later recommended
- npm
- Docker Desktop or Docker Engine
- Minikube
- kubectl
- Jenkins on Windows if you want to test with Jenkins

## Run Locally

From the project root:

```powershell
cd "c:\Users\prava\devops project lab\devops 2"
cd backend
npm install
npm start
```

Then open:

```text
http://localhost:3000
```

Notes:

- The backend already includes a `start` script, so `npm start` works.
- The frontend is plain static HTML served by Express, so there is no separate frontend install or build step.

## Run With Docker

From the project root:

```powershell
cd "c:\Users\prava\devops project lab\devops 2"
docker build -t contact-information-form .
docker run -p 3000:3000 contact-information-form
```

Then open:

```text
http://localhost:3000
```

## Run With Kubernetes Using Minikube

This repository is already configured for Kubernetes.

Current Kubernetes resources in this repo:

- Deployment name: `contact-information-form`
- Service name: `contact-information-form-service`
- Service type: `NodePort`
- NodePort: `30008`

### Start Minikube

```powershell
cd "c:\Users\prava\devops project lab\devops 2"
minikube start
```

### Build the Image Inside Minikube

The deployment uses:

- `image: contact-information-form`
- `imagePullPolicy: Never`

So the image must exist inside the Minikube environment:

```powershell
minikube image build -t contact-information-form .
```

### Apply Kubernetes Manifests

```powershell
kubectl apply -f .\k8s\deployment.yaml
kubectl apply -f .\k8s\service.yaml
```

### Verify Resources

```powershell
kubectl get pods
kubectl get svc
kubectl get all
```

### Open the Application

Recommended:

```powershell
minikube service contact-information-form-service
```

If you want the URL only:

```powershell
minikube service contact-information-form-service --url
```

You can also use port forwarding:

```powershell
kubectl port-forward service/contact-information-form-service 3000:3000
```

Then open:

```text
http://localhost:3000
```

### Useful Kubernetes Commands

```powershell
kubectl describe pod -l app=contact-information-form
kubectl logs deployment/contact-information-form
minikube dashboard
```

### Stop and Clean Up

```powershell
kubectl delete -f .\k8s\service.yaml
kubectl delete -f .\k8s\deployment.yaml
minikube stop
```

## Jenkins Setup on Windows

If you want to test or demonstrate this project using Jenkins on Windows:

### Install Jenkins

1. Install JDK 11 or JDK 17.
2. Make sure Java is available in `PATH`.
3. Open [https://www.jenkins.io/download/](https://www.jenkins.io/download/).
4. Download the Windows Installer (`.msi`).
5. Install Jenkins with the default options.
6. Open Jenkins at:

```text
http://localhost:8080
```

7. Unlock Jenkins using the initial admin password shown by Jenkins.
8. If needed, restart Jenkins from `services.msc`.
9. Install these plugins from `Manage Jenkins -> Plugins`:
   - Git
   - Maven Integration
   - Pipeline
   - JUnit
   - TestNG
10. In `Manage Jenkins -> Tools`, configure JDK and Maven if required.

## Jenkins Freestyle Job

Create a Freestyle project and configure:

- Source Code Management: `Git`
- Repository URL: `https://github.com/Pravas-Doddmane/DevOps-Project-Contact-Information-Form.git`
- Branch: `*/main`

### Execute Windows Batch Command

Use this command in the build step:

```bat
echo PROJECT STRUCTURE
dir
echo.

REM Backend
cd backend
npm install
start cmd /k npm start
```

Important note:

- This repo does not contain a separate frontend `package.json`, so commands like `cd frontend`, `npm install`, and `npm run build` are not applicable here.
- The frontend is already served by the Express backend.
- For non-interactive Jenkins agents, `start cmd /k npm start` may open a new window instead of keeping logs in the job console. In that case, prefer `npm start` or `start /B npm start`.

## API / Routes

- `GET /`
  Serves the frontend form.

- `POST /submit`
  Accepts submitted form data and returns a formatted HTML response.

## Troubleshooting

### Port 3000 is already in use

Stop the process using port `3000`, or update the server port in `backend/server.js` and run again.

### Kubernetes pod is not starting

Check:

```powershell
kubectl get pods
kubectl describe pod -l app=contact-information-form
kubectl logs deployment/contact-information-form
```

### Minikube service is not opening

Run:

```powershell
minikube service contact-information-form-service --url
```

and open the returned URL manually in the browser.

## Summary

This project is a simple DevOps-friendly web application that demonstrates:

- Local Node.js execution
- Docker-based containerization
- Kubernetes deployment with Minikube
- Jenkins-based automation on Windows

It is a good beginner-friendly project for understanding how a small Node.js application moves from local development to containerization and deployment.
