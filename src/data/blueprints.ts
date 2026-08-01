import { ArchitectureProposal, ArchitectureRequest } from "../types/architecture";

export interface BlueprintTemplate {
  id: string;
  name: string;
  category: string;
  badge: string;
  description: string;
  request: ArchitectureRequest;
  sampleProposal: ArchitectureProposal;
}

export const BLUEPRINT_TEMPLATES: BlueprintTemplate[] = [
  {
    id: "genai-rag",
    name: "Serverless GenAI RAG Application",
    category: "AI & Vector Search",
    badge: "Vertex AI + Cloud Run",
    description: "Enterprise Retrieval-Augmented Generation (RAG) platform with Vertex AI Search & Conversation, Cloud Storage document ingestion, Cloud Run microservices, and Firestore metadata storage.",
    request: {
      prompt: "Design a high-throughput, enterprise GenAI RAG platform capable of ingesting PDF/DOCX documents into Vector Search, generating grounded answers using Vertex AI Gemini models, and serving web & API clients with low latency and role-based access control.",
      industry: "Enterprise Knowledge Base / Legal AI",
      trafficScale: "500,000 queries/day",
      availability: "99.95% Multi-Zone",
      budget: "$800 - $1,500 / month",
      compliance: "SOC2, HIPAA Compliant Data Enclave",
      preferredServices: "Vertex AI, Cloud Run, Firestore, Cloud Storage, Eventarc",
      environment: "production",
    },
    sampleProposal: {
      title: "Enterprise Serverless GenAI RAG Platform Architecture",
      summary: "A production-grade, event-driven serverless architecture for Retrieval-Augmented Generation (RAG) leveraging GCP Vertex AI Vector Search, Cloud Run microservices, Eventarc document pipelines, and Firestore metadata store.",
      requirements: [
        "Automated document ingestion and chunking upon Cloud Storage file upload",
        "Vector embedding generation via Vertex AI Text Embedding API",
        "Low-latency vector similarity search (<50ms p99) via Vertex AI Vector Search",
        "Grounded text generation using Gemini 3.6 Flash / Pro with safety filters",
        "Role-Based Access Control (RBAC) via IAM and Secret Manager",
        "Full audit logging and Cloud Monitoring telemetry for token usage",
      ],
      recommendedServices: [
        { name: "Vertex AI Vector Search", category: "AI/Analytics", reasoning: "Provides scalable vector indexing and approximate nearest neighbor search with sub-second latency.", tier: "Enterprise Managed" },
        { name: "Cloud Run", category: "Compute", reasoning: "Autoscaling container runtime for API backend and ingestion workers with zero-scaling cost savings.", tier: "Fully Managed" },
        { name: "Cloud Storage", category: "Storage", reasoning: "Secure object store for raw PDF, DOCX, and unstructured training corpora.", tier: "Standard SLA" },
        { name: "Firestore", category: "Database", reasoning: "NoSQL document database for conversation history, document chunk metadata, and session tokens.", tier: "Native Mode" },
        { name: "Eventarc", category: "Networking", reasoning: "Event bus triggering Cloud Run workers instantly upon document upload to GCS.", tier: "Serverless Events" },
        { name: "Secret Manager", category: "Security", reasoning: "Securely manages API keys, OAuth tokens, and system secrets.", tier: "Global KMS Backed" },
      ],
      architectureOverview: "Data ingestion begins when documents are uploaded to an encrypted Cloud Storage bucket. An Eventarc trigger invokes a Cloud Run Document Parser service that extracts text, generates vector embeddings using Vertex AI Embeddings, and indexes them in Vertex AI Vector Search. Search queries enter through Cloud Load Balancing with Cloud Armor WAF protection, hit the Cloud Run RAG Query Service, perform similarity retrieval against Vector Search, and pass context to Vertex AI Gemini for grounded response synthesis.",
      securityConsiderations: [
        "Enforce Customer-Managed Encryption Keys (CMEK) on Cloud Storage buckets and Firestore database.",
        "Implement Private Service Connect (PSC) for private connectivity between Cloud Run and Vertex AI.",
        "Configure Least Privilege IAM Roles for Cloud Run service accounts (roles/aiplatform.user, roles/datastore.user).",
        "Use Secret Manager for sensitive configuration parameters with version audit logs enabled.",
        "Deploy Cloud Armor WAF rules to defend against SQLi, XSS, and DDoS attacks on API endpoints.",
      ],
      networkingDesign: "Deploy Cloud Run services with VPC Service Egress connector inside a Serverless VPC Access connector. All egress traffic to Vertex AI and Firestore routes through private Google APIs without leaving Google's internal backbone. External client traffic passes through an HTTPS External Application Load Balancer integrated with Cloud Armor and Cloud CDN for static assets.",
      storageStrategy: "Cloud Storage multi-region bucket for document store with Object Lifecycle Management to archive raw files to Nearline storage after 30 days. Firestore Native Mode in multi-region configuration for sub-10ms session persistence and real-time streaming updates.",
      databaseRecommendation: "Firestore in Native Mode for document metadata, user query history, and chat context. Firestore provides automatic multi-region replication, seamless scaling to millions of documents, and flexible indexing.",
      deploymentStrategy: "Blue-Green deployment using Cloud Run traffic splitting. CI/CD pipelines build container images via Cloud Build, store them in Artifact Registry, and deploy revision candidates with 10% canary traffic testing before 100% rollout.",
      monitoringLogging: "Integrate Cloud Monitoring dashboards for Cloud Run concurrency, CPU utilization, and HTTP error rates. Route all container logs and Vertex AI audit events to Cloud Logging. Set up Cloud Monitoring alert policies for p99 latency spikes >1500ms or 5xx HTTP rates >1%.",
      disasterRecovery: "Firestore multi-region deployment ensures automatic RPO = 0 and RTO < 5 seconds across regional outages. Cloud Storage objects replicated across dual-regions with Versioning enabled. Terraform scripts maintain 100% reproducible infra.",
      costEstimate: {
        totalMonthlyUsd: 685,
        breakdown: [
          { service: "Cloud Run (Compute & Execution)", costUsd: 120, unit: "vCPU / Memory hours", details: "Autoscaling 0 to 20 instances" },
          { service: "Vertex AI Vector Search & Embeddings", costUsd: 320, unit: "Index endpoint hours + API calls", details: "1 Index with 100k vectors" },
          { service: "Firestore Native Database", costUsd: 85, unit: "Read/Write ops & Storage", details: "5M reads, 1M writes/mo" },
          { service: "Cloud Storage & Eventarc", costUsd: 40, unit: "Storage GB & Event invocations", details: "500 GB multi-region data" },
          { service: "Cloud Load Balancing & Armor", costUsd: 120, unit: "Rule evaluations & Forwarding rules", details: "Basic WAF ruleset" },
        ],
        optimizationTips: [
          "Use Cloud Run Min Instances = 0 during non-business hours to save up to 40% on compute cost.",
          "Enable Vector Search index compression (e.g., Scalar Quantization) to reduce index RAM footprint by 50%.",
          "Set GCS Lifecycle policy to move unaccessed raw documents to Coldline storage after 90 days.",
        ],
      },
      terraformHcl: {
        mainTf: `# Google Cloud Provider Configuration
provider "google" {
  project = var.project_id
  region  = var.region
}

# Cloud Storage Bucket for Document Ingestion
resource "google_storage_bucket" "document_ingest" {
  name                     = "\${var.project_id}-rag-docs"
  location                 = "US"
  force_destroy            = false
  uniform_bucket_level_access = true

  versioning {
    enabled = true
  }

  lifecycle_rule {
    action {
      type = "SetStorageClass"
      storage_class = "NEARLINE"
    }
    condition {
      age = 30
    }
  }
}

# Cloud Run Service for RAG API Backend
resource "google_cloud_run_v2_service" "rag_backend" {
  name     = "rag-backend-api"
  location = var.region
  ingress  = "INGRESS_TRAFFIC_ALL"

  template {
    service_account = google_service_account.rag_sa.email

    containers {
      image = "us-docker.pkg.dev/\${var.project_id}/rag-repo/backend:v1.0.0"

      resources {
        limits = {
          cpu    = "2000m"
          memory = "2Gi"
        }
      }

      env {
        name  = "BUCKET_NAME"
        value = google_storage_bucket.document_ingest.name
      }
    }

    scaling {
      min_instance_count = 0
      max_instance_count = 20
    }
  }
}

# Dedicated Service Account following Least Privilege
resource "google_service_account" "rag_sa" {
  account_id   = "rag-backend-sa"
  display_name = "Service Account for RAG Backend"
}`,
        variablesTf: `variable "project_id" {
  type        = string;
  description = "GCP Project ID";
}

variable "region" {
  type        = string;
  default     = "us-central1";
  description = "Primary GCP Region";
}`,
        outputsTf: `output "rag_backend_url" {
  value       = google_cloud_run_v2_service.rag_backend.uri
  description = "Public HTTP Endpoint for Cloud Run Backend"
}

output "ingest_bucket_name" {
  value       = google_storage_bucket.document_ingest.name
  description = "GCS Ingest Bucket Name"
}`,
      },
      gcloudCommands: [
        { description: "Create GCP Project and set active configuration", command: "gcloud projects create my-rag-genai-app --name='GenAI RAG Platform'\ngcloud config set project my-rag-genai-app" },
        { description: "Enable required Google Cloud Service APIs", command: "gcloud services enable run.googleapis.com aiplatform.googleapis.com eventarc.googleapis.com storage.googleapis.com firestore.googleapis.com secretmanager.googleapis.com" },
        { description: "Deploy Cloud Run Backend Container Service", command: "gcloud run deploy rag-backend-api \\\n  --image=us-docker.pkg.dev/my-rag-genai-app/rag-repo/backend:v1.0.0 \\\n  --platform=managed \\\n  --region=us-central1 \\\n  --allow-unauthenticated \\\n  --min-instances=0 \\\n  --max-instances=20" },
        { description: "Configure Eventarc trigger for GCS document uploads", command: "gcloud eventarc triggers create gcs-doc-trigger \\\n  --destination-run-service=rag-backend-api \\\n  --destination-run-path=/api/ingest \\\n  --event-filters='type=google.cloud.storage.object.v1.finalized' \\\n  --event-filters='bucket=my-rag-genai-app-rag-docs' \\\n  --service-account=rag-backend-sa@my-rag-genai-app.iam.gserviceaccount.com" },
      ],
      kubernetesYaml: `# Manifest for GKE deployment option if running on Kubernetes instead of Cloud Run
apiVersion: apps/v1
kind: Deployment
metadata:
  name: rag-service
  namespace: genai
  labels:
    app: rag-service
spec:
  replicas: 3
  selector:
    matchLabels:
      app: rag-service
  template:
    metadata:
      labels:
        app: rag-service
    spec:
      serviceAccountName: k8s-rag-workload-identity
      containers:
      - name: backend
        image: us-docker.pkg.dev/my-rag-genai-app/rag-repo/backend:v1.0.0
        ports:
        - containerPort: 8080
        resources:
          requests:
            cpu: "500m"
            memory: "1Gi"
          limits:
            cpu: "2000m"
            memory: "2Gi"
        readinessProbe:
          httpGet:
            path: /health
            port: 8080
          initialDelaySeconds: 5
          periodSeconds: 10
---
apiVersion: v1
kind: Service
metadata:
  name: rag-service
  namespace: genai
spec:
  type: ClusterIP
  ports:
  - port: 80
    targetPort: 8080
  selector:
    app: rag-service`,
      cicdPipeline: `# .github/workflows/deploy.yml
name: Deploy GenAI RAG Application to Google Cloud Run

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    permissions:
      contents: 'read'
      id-token: 'write'

    steps:
    - name: Checkout Repository
      uses: actions/checkout@v4

    - name: Authenticate to Google Cloud
      uses: google-github-actions/auth@v2
      with:
        workload_identity_provider: 'projects/123456789/locations/global/workloadIdentityPools/github-pool/providers/github-provider'
        service_account: 'github-actions-deployer@my-rag-genai-app.iam.gserviceaccount.com'

    - name: Set up Cloud SDK
      uses: google-github-actions/setup-gcloud@v2

    - name: Authorize Docker for Artifact Registry
      run: gcloud auth configure-docker us-central1-docker.pkg.dev --quiet

    - name: Build and Push Container Image
      run: |
        docker build -t us-central1-docker.pkg.dev/\${{ secrets.GCP_PROJECT }}/rag-repo/backend:\${{ github.sha }} .
        docker push us-central1-docker.pkg.dev/\${{ secrets.GCP_PROJECT }}/rag-repo/backend:\${{ github.sha }}

    - name: Deploy Revision to Cloud Run
      run: |
        gcloud run deploy rag-backend-api \\
          --image us-central1-docker.pkg.dev/\${{ secrets.GCP_PROJECT }}/rag-repo/backend:\${{ github.sha }} \\
          --region us-central1 \\
          --platform managed`,
      risksAndTradeoffs: [
        { risk: "Vector Search cold-start index loading delay", impact: "First search requests after index rebuild might see higher latency", mitigation: "Use continuous index deployment with pre-warmed endpoints." },
        { risk: "LLM Hallucination or Out-of-Context generation", impact: "Users receive inaccurate domain answers", mitigation: "Configure strict system prompts with grounded threshold checks and search citations." },
        { risk: "Surge in storage & index hosting cost", impact: "Cost overruns if document count scales 10x rapidly", mitigation: "Enforce per-tenant quota limits and budget threshold alerts in Cloud Billing." },
      ],
      futureImprovements: [
        "Implement Vertex AI Search hybrid search combining keyword (BM25) and semantic vector search.",
        "Add streaming server-sent events (SSE) for word-by-word token generation on web UI.",
        "Integrate Cloud Armor Security Policies with reCAPTCHA Enterprise bot detection.",
      ],
      wellArchitectedScores: {
        operationalExcellence: 92,
        security: 95,
        reliability: 90,
        performanceEfficiency: 94,
        costOptimization: 88,
      },
      diagramNodes: [
        { id: "client", label: "Web / Mobile Client", category: "Edge", tier: "Client/Edge", details: "HTTPS Client App" },
        { id: "lb", label: "Cloud Load Balancer + Armor", category: "Networking", tier: "Ingress/Security", details: "External HTTPS LB with WAF" },
        { id: "cloudrun", label: "Cloud Run API Service", category: "Compute", tier: "Compute/App", details: "Autoscaling 0-20 instances" },
        { id: "gcs", label: "Cloud Storage Bucket", category: "Storage", tier: "Data/Persistence", details: "Document Ingestion Bucket" },
        { id: "eventarc", label: "Eventarc Bus", category: "Networking", tier: "Compute/App", details: "GCS Upload Trigger" },
        { id: "vectorsearch", label: "Vertex AI Vector Search", category: "AI/Analytics", tier: "Analytics/AI", details: "Sub-50ms Vector ANN Search" },
        { id: "gemini", label: "Vertex AI Gemini 3.6", category: "AI/Analytics", tier: "Analytics/AI", details: "LLM Response Generation" },
        { id: "firestore", label: "Firestore Metadata DB", category: "Database", tier: "Data/Persistence", details: "Session & Chunk Metadata" },
        { id: "monitoring", label: "Cloud Operations Suite", category: "Operations", tier: "Management/Ops", details: "Logging, Tracing, Metrics" },
      ],
      diagramEdges: [
        { from: "client", to: "lb", label: "HTTPS / TLS 1.3", protocol: "HTTPS" },
        { from: "lb", to: "cloudrun", label: "Proxy Egress", protocol: "HTTP/2" },
        { from: "gcs", to: "eventarc", label: "Object Finalized", protocol: "PubSub Event" },
        { from: "eventarc", to: "cloudrun", label: "Invoke Ingest Worker", protocol: "HTTP POST" },
        { from: "cloudrun", to: "vectorsearch", label: "Vector KNN Query", protocol: "gRPC" },
        { from: "cloudrun", to: "gemini", label: "Grounded Prompt", protocol: "REST API" },
        { from: "cloudrun", to: "firestore", label: "Save Chat Context", protocol: "gRPC" },
        { from: "cloudrun", to: "monitoring", label: "Telemetry & Logs", protocol: "OpenTelemetry" },
      ],
    },
  },
  {
    id: "gke-enterprise",
    name: "Enterprise GKE Multi-Region Platform",
    category: "Container Orchestration",
    badge: "GKE + Cloud Spanner",
    description: "Multi-region GKE Enterprise cluster deployment with Cloud Spanner global database, Service Mesh, Private Service Connect, and Cloud Armor DDoS mitigation.",
    request: {
      prompt: "Design a mission-critical, multi-region Kubernetes platform on GKE for a high-concurrency microservices system. Must support global zero-downtime deployments, Cloud Spanner multi-region database, strict network isolation, and PCI-DSS compliance.",
      industry: "Fintech / Global Banking",
      trafficScale: "25,000 requests/second",
      availability: "99.999% Multi-Region Active-Active",
      budget: "$5,000 - $12,000 / month",
      compliance: "PCI-DSS Level 1, ISO 27001",
      preferredServices: "GKE Enterprise, Cloud Spanner, Cloud Armor, Anthos Service Mesh, Secret Manager",
      environment: "production",
    },
    sampleProposal: {
      title: "Enterprise Multi-Region GKE & Cloud Spanner Platform",
      summary: "A fault-tolerant active-active multi-region platform utilizing GKE Enterprise clusters in us-east4 and us-west1, synchronized with a Cloud Spanner multi-region instance, controlled via Google Cloud HTTP(S) Global Load Balancing and Anthos Service Mesh.",
      requirements: [
        "99.999% SLA active-active multi-region resiliency",
        "Sub-10ms global database write latency with linear horizontal scaling",
        "PCI-DSS Level 1 compliant network segmentation and zero-trust service mesh",
        "Automated GitOps deployments with ArgoCD and GKE Workload Identity",
        "Centralized audit logging, threat detection, and real-time vulnerability scanning",
      ],
      recommendedServices: [
        { name: "GKE Enterprise", category: "Compute", reasoning: "Provides multi-cluster management, declarative GitOps configuration, and advanced security policies.", tier: "Autopilot / Standard" },
        { name: "Cloud Spanner", category: "Database", reasoning: "Strong consistency, relational SQL semantics, and 99.999% availability across multi-region configurations.", tier: "Multi-Region Enterprise" },
        { name: "Cloud Armor", category: "Security", reasoning: "Enterprise DDoS protection, WAF rulesets, and adaptive rate limiting at the Google edge.", tier: "Enterprise Tier" },
        { name: "Anthos Service Mesh (ASM)", category: "Networking", reasoning: "mTLS encryption, traffic management, and cross-cluster service discovery.", tier: "Managed Istio" },
        { name: "Security Command Center Premium", category: "Security", reasoning: "Threat detection, container vulnerability assessment, and compliance posture monitoring.", tier: "Premium Tier" },
      ],
      architectureOverview: "Global traffic hits Google Cloud Global External HTTP(S) Load Balancing with Cloud Armor WAF. The Load Balancer intelligently routes client traffic to the nearest healthy GKE Enterprise cluster (us-east4 or us-west1). Inside each cluster, Anthos Service Mesh handles mTLS encrypted inter-service communication. Microservices query a multi-region Cloud Spanner instance with global strong consistency. Backup pipelines stream Spanner snapshots to dual-region Cloud Storage.",
      securityConsiderations: [
        "Configure GKE Private Clusters with Public Endpoint Disabled and Master Authorized Networks.",
        "Implement GKE Workload Identity to map Kubernetes Service Accounts directly to GCP IAM roles.",
        "Enforce zero-trust mTLS encryption across all pod communication using Anthos Service Mesh.",
        "Store database credentials and certificates in Secret Manager and sync via External Secrets Operator.",
        "Enable Security Command Center Premium for real-time container threat analysis and compliance tracking.",
      ],
      networkingDesign: "Shared VPC topology with dedicated subnets per region, Cloud NAT for outbound internet egress, and Private Service Connect for Cloud Spanner connection. Firewall rules strictly deny all inbound public IP access to GKE worker nodes.",
      storageStrategy: "Cloud Spanner with 3-region multi-region configuration (us-east4, us-west1, us-central1 witness). Persistent Disk SSD (pd-ssd) for stateful GKE workloads requiring high IOPS.",
      databaseRecommendation: "Cloud Spanner multi-region setup (nam-asia or nam6 configuration). Provides unlimited horizontal scaling, ACID transactions, relational SQL support, and zero downtime maintenance.",
      deploymentStrategy: "GitOps deployment powered by ArgoCD or Cloud Deploy. Infrastructure defined via Terraform. Application releases executed using progressive canary deployments managed by Flagger.",
      monitoringLogging: "GKE Native Cloud Operations integration (Cloud Logging & Cloud Monitoring). Prometheus and Grafana dashboards for cluster metrics, container CPU/RAM throttle, and Spanner transaction commit latency.",
      disasterRecovery: "Active-Active dual-region deployment guarantees RPO = 0 and RTO < 10 seconds. In the event of an entire GCP region failure, Global Load Balancing automatically drains traffic to the healthy region within seconds.",
      costEstimate: {
        totalMonthlyUsd: 8450,
        breakdown: [
          { service: "GKE Enterprise Clusters (2 Regions, 12 Nodes)", costUsd: 3200, unit: "Node hours + GKE Mgmt Fee", details: "e2-standard-8 instances" },
          { service: "Cloud Spanner (Multi-Region 3 Nodes)", costUsd: 2900, unit: "Spanner Node Hours", details: "3 Spanner processing units" },
          { service: "Global Load Balancing & Cloud Armor Enterprise", costUsd: 1400, unit: "Ingress bandwidth + WAF rules", details: "DDoS Protection & WAF" },
          { service: "Inter-Region Data Egress & Private Service Connect", costUsd: 650, unit: "Network Data Transfer", details: "Cross-region mesh traffic" },
          { service: "Security Command Center & Cloud Operations", costUsd: 300, unit: "Log volume & vulnerability scans", details: "Audit & compliance logs" },
        ],
        optimizationTips: [
          "Utilize Committed Use Discounts (CUDs) for GKE compute nodes and Cloud Spanner nodes to reduce monthly bills by 37% - 55%.",
          "Migrate stateless microservices to GKE Spot Pods for non-critical background jobs.",
        ],
      },
      terraformHcl: {
        mainTf: `# GKE Multi-Region Terraform Cluster Module
module "gke_us_east4" {
  source  = "terraform-google-modules/kubernetes-engine/google//modules/private-cluster"
  version = "~> 30.0"

  project_id             = var.project_id
  name                   = "gke-prod-us-east4"
  region                 = "us-east4"
  network                = google_compute_network.shared_vpc.name
  subnetwork             = google_compute_subnetwork.subnetwork_east4.name
  ip_range_pods          = "pods-east4"
  ip_range_services      = "services-east4"
  enable_private_nodes   = true
  enable_private_endpoint = false
  master_ipv4_cidr_block = "172.16.0.0/28"

  node_pools = [
    {
      name         = "main-pool"
      machine_type = "e2-standard-8"
      min_count    = 3
      max_count    = 10
      auto_upgrade = true
    }
  ]
}

# Cloud Spanner Multi-Region Instance
resource "google_spanner_instance" "spanner_db" {
  config       = "nam6"
  display_name = "Enterprise Global Spanner"
  num_nodes    = 3
  labels = {
    environment = "production"
  }
}`,
        variablesTf: `variable "project_id" { type = string }
variable "primary_region" { type = string, default = "us-east4" }
variable "secondary_region" { type = string, default = "us-west1" }`,
        outputsTf: `output "spanner_instance_id" {
  value = google_spanner_instance.spanner_db.name
}
output "gke_cluster_east_name" {
  value = module.gke_us_east4.name
}`,
      },
      gcloudCommands: [
        { description: "Authenticate gcloud CLI and set active project", command: "gcloud config set project my-fintech-gke-prod" },
        { description: "Fetch GKE Cluster credentials for kubectl access", command: "gcloud container clusters get-credentials gke-prod-us-east4 --region us-east4" },
        { description: "Verify Anthos Service Mesh status on cluster", command: "gcloud container fleet mesh describe --project=my-fintech-gke-prod" },
      ],
      kubernetesYaml: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: payment-gateway
  namespace: production
spec:
  replicas: 5
  selector:
    matchLabels:
      app: payment-gateway
  template:
    metadata:
      labels:
        app: payment-gateway
    spec:
      containers:
      - name: gateway
        image: us-docker.pkg.dev/my-fintech-gke-prod/apps/payment-gateway:v2.4.0
        ports:
        - containerPort: 8080
        env:
        - name: SPANNER_DATABASE
          value: "projects/my-fintech-gke-prod/instances/spanner-db/databases/payments"`,
      cicdPipeline: `# GitHub Actions Pipeline for GKE GitOps
name: GKE GitOps Deployment
on:
  push:
    branches: [ main ]
jobs:
  validate-and-deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v4
    - uses: google-github-actions/auth@v2
      with:
        workload_identity_provider: 'projects/12345/locations/global/workloadIdentityPools/gh-pool/providers/gh-provider'
        service_account: 'cd-deployer@my-fintech-gke-prod.iam.gserviceaccount.com'
    - run: gcloud container clusters get-credentials gke-prod-us-east4 --region us-east4
    - run: kubectl apply -f k8s/production/`,
      risksAndTradeoffs: [
        { risk: "Higher architectural complexity with multi-cluster mesh", impact: "Increased day-2 operational overhead", mitigation: "Automate fleet management with GKE Enterprise Fleet GitOps." },
        { risk: "Cross-region network egress costs", impact: "Higher network charges if services call cross-region frequently", mitigation: "Enforce local cluster affinity routing rules in ASM." },
      ],
      futureImprovements: [
        "Implement Backup for GKE for automated cluster persistent volume snapshotting.",
        "Add Cloud Armor Adaptive Protection to dynamically train ML models on traffic baseline.",
      ],
      wellArchitectedScores: {
        operationalExcellence: 96,
        security: 98,
        reliability: 99,
        performanceEfficiency: 95,
        costOptimization: 82,
      },
      diagramNodes: [
        { id: "users", label: "Global Users & API Clients", category: "Edge", tier: "Client/Edge", details: "Global HTTPS Clients" },
        { id: "gbalancer", label: "Global External LB + Cloud Armor", category: "Networking", tier: "Ingress/Security", details: "Anycast Global VIP" },
        { id: "gke_east", label: "GKE Cluster (us-east4)", category: "Compute", tier: "Compute/App", details: "Primary Node Pool" },
        { id: "gke_west", label: "GKE Cluster (us-west1)", category: "Compute", tier: "Compute/App", details: "Secondary Node Pool" },
        { id: "spanner", label: "Cloud Spanner Multi-Region", category: "Database", tier: "Data/Persistence", details: "ACID Synchronous DB" },
        { id: "scc", label: "Security Command Center", category: "Security", tier: "Management/Ops", details: "Threat Monitoring" },
      ],
      diagramEdges: [
        { from: "users", to: "gbalancer", label: "HTTPS / TLS 1.3", protocol: "HTTPS" },
        { from: "gbalancer", to: "gke_east", label: "Active Traffic 60%", protocol: "HTTP/2" },
        { from: "gbalancer", to: "gke_west", label: "Active Traffic 40%", protocol: "HTTP/2" },
        { from: "gke_east", to: "spanner", label: "Private Service Connect", protocol: "gRPC" },
        { from: "gke_west", to: "spanner", label: "Private Service Connect", protocol: "gRPC" },
        { from: "gke_east", to: "scc", label: "Audit Telemetry", protocol: "gRPC" },
      ],
    },
  },
  {
    id: "bigdata-analytics",
    name: "Real-Time Big Data Lakehouse",
    category: "Data & Analytics",
    badge: "Pub/Sub + Dataflow + BigQuery",
    description: "Streaming & batch data ingestion pipeline using Pub/Sub, Dataflow Apache Beam, BigQuery Lakehouse with Iceberg support, and Looker dashboards.",
    request: {
      prompt: "Build an enterprise real-time streaming data ingestion and analytics lakehouse on GCP capable of handling 50,000 events/sec, performing windowed aggregations, storing raw JSON in GCS, and serving analytics via BigQuery and Looker.",
      industry: "AdTech / IoT Analytics",
      trafficScale: "100 Million events / day",
      availability: "99.9% High Throughput",
      budget: "$1,800 - $3,500 / month",
      compliance: "GDPR, Right-to-be-forgotten dataset partition",
      preferredServices: "Pub/Sub, Dataflow, BigQuery, Cloud Storage, Dataplex, Looker",
      environment: "production",
    },
    sampleProposal: {
      title: "Real-Time Streaming Analytics Lakehouse Architecture",
      summary: "An end-to-end event streaming and analytics platform utilizing Pub/Sub topic streaming, Dataflow autoscaling Apache Beam jobs, BigQuery streaming inserts, and Cloud Storage raw data lake governed by Dataplex.",
      requirements: [
        "Ingest 50,000 JSON events/sec with sub-second ingestion latency",
        "Perform tumbling and sliding window aggregations in Dataflow",
        "Store historical raw payload files in Cloud Storage (Parquet/Iceberg format)",
        "Provide serverless SQL analytics in BigQuery with Column-Level Security",
        "Render real-time executive dashboards using Looker",
      ],
      recommendedServices: [
        { name: "Pub/Sub", category: "AI/Analytics", reasoning: "Global asynchronous event ingestion bus with guaranteed at-least-once delivery.", tier: "Serverless Messaging" },
        { name: "Dataflow", category: "AI/Analytics", reasoning: "Managed Apache Beam runner for unified stream and batch processing with auto-healing.", tier: "Autoscaling Runner" },
        { name: "BigQuery", category: "Database", reasoning: "Serverless enterprise data warehouse with built-in ML and streaming storage engine.", tier: "Editions / On-Demand" },
        { name: "Dataplex", category: "Operations", reasoning: "Data governance, metadata discovery, data quality checks, and lineage tracking.", tier: "Managed Governance" },
        { name: "Looker", category: "AI/Analytics", reasoning: "Enterprise BI visualization platform with centralized LookML data model.", tier: "Hosted Cloud" },
      ],
      architectureOverview: "IoT and mobile application logs stream directly into Pub/Sub topics. Dataflow subscribes to Pub/Sub, validates schemas, executes windowed transformations, and streams processed records into BigQuery tables while writing unparsed raw events to Cloud Storage. Data Analysts run SQL queries on BigQuery, while Looker serves interactive dashboards to business stakeholders.",
      securityConsiderations: [
        "Apply BigQuery Column-Level Access Control using Policy Tags for PII fields (Email, IP).",
        "Encrypt Pub/Sub message topics with Customer-Managed Encryption Keys (CMEK).",
        "Enforce IAM fine-grained permissions (roles/bigquery.dataViewer vs roles/bigquery.admin).",
        "Use BigQuery Data Masking rules for sensitive customer identifiers.",
      ],
      networkingDesign: "Dataflow workers execute inside a private VPC subnet with External IP disabled and Cloud NAT for software package updates. Private Google Access is enabled for direct communication to BigQuery and Cloud Storage.",
      storageStrategy: "Cloud Storage bucket formatted as Apache Iceberg or Parquet for long-term historical cold data. BigQuery managed storage with Time Partitioning (by Event Timestamp) and Clustering (by Customer ID).",
      databaseRecommendation: "BigQuery for real-time analytics warehouse. Offers separation of storage and compute, automatic partition expiration, and instant SQL query execution over petabyte scale.",
      deploymentStrategy: "Dataflow pipelines deployed using Flex Templates stored in Artifact Registry. Infrastructure provisioned with Terraform.",
      monitoringLogging: "Pub/Sub unack message count alerts. Dataflow system lag and watermark delay metrics in Cloud Monitoring. BigQuery slot utilization dashboards.",
      disasterRecovery: "Pub/Sub retains unread messages for up to 7 days. BigQuery Failover and Time Travel (up to 7 days snapshot restoration). GCS dual-region bucket replication.",
      costEstimate: {
        totalMonthlyUsd: 2250,
        breakdown: [
          { service: "Pub/Sub Topic Ingestion & Egress", costUsd: 280, unit: "GB ingested", details: "3 TB streaming data/month" },
          { service: "Dataflow Streaming Pipeline (Workers)", costUsd: 1100, unit: "vCPU & Memory Hours", details: "Autoscaling 2-10 n1-standard-2 workers" },
          { service: "BigQuery Storage & Active Slots", costUsd: 620, unit: "Storage TB + Query Slots", details: "5 TB active storage + On-demand queries" },
          { service: "Cloud Storage Data Lake & Dataplex", costUsd: 250, unit: "Storage GB + Data Quality Scans", details: "10 TB Parquet archives" },
        ],
        optimizationTips: [
          "Use BigQuery Storage Write API instead of legacy streaming API to save 50% on ingestion cost.",
          "Partition BigQuery tables by DAY and cluster by common filter columns to dramatically cut scanned query bytes.",
        ],
      },
      terraformHcl: {
        mainTf: `# Pub/Sub Topic for Event Stream
resource "google_pubsub_topic" "event_stream" {
  name = "telemetry-events-topic"
}

resource "google_pubsub_subscription" "dataflow_sub" {
  name  = "telemetry-dataflow-sub"
  topic = google_pubsub_topic.event_stream.name
  ack_deadline_seconds = 30
}

# BigQuery Dataset and Partitioned Table
resource "google_bigquery_dataset" "analytics_ds" {
  dataset_id = "telemetry_analytics"
  region     = var.region
}

resource "google_bigquery_table" "events_table" {
  dataset_id = google_bigquery_dataset.analytics_ds.dataset_id
  table_id   = "raw_events"

  time_partitioning {
    type  = "DAY"
    field = "timestamp"
  }

  clustering = ["event_type", "user_id"]
}`,
        variablesTf: `variable "project_id" { type = string }
variable "region" { type = string, default = "us-central1" }`,
        outputsTf: `output "pubsub_topic_id" { value = google_pubsub_topic.event_stream.id }
output "bigquery_table_id" { value = google_bigquery_table.events_table.id }`,
      },
      gcloudCommands: [
        { description: "Create Pub/Sub Topic for telemetry stream", command: "gcloud pubsub topics create telemetry-events-topic" },
        { description: "Create BigQuery Dataset in us-central1", command: "bq mk --location=us-central1 --dataset telemetry_analytics" },
      ],
      kubernetesYaml: `# Optional Dataflow local launcher job or Flink job on GKE
apiVersion: batch/v1
kind: Job
metadata:
  name: dataflow-flex-template-launcher
spec:
  template:
    spec:
      containers:
      - name: launcher
        image: gcr.io/cloud-builders/gcloud
        command: ["gcloud", "dataflow", "flex-template", "run", "streaming-job"]
      restartPolicy: Never`,
      cicdPipeline: `# GitHub Actions Pipeline for Dataflow Template Deployment
name: Build and Deploy Dataflow Pipeline
on:
  push:
    branches: [ main ]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v4
    - name: Set up JDK
      uses: actions/setup-java@v4
      with:
        java-version: '17'
        distribution: 'temurin'`,
      risksAndTradeoffs: [
        { risk: "Dataflow streaming worker lag during traffic spikes", impact: "Delayed real-time dashboards", mitigation: "Enable Dataflow Auto-scaling and set maximum worker limits generously." },
      ],
      futureImprovements: [
        "Implement BigQuery ML models for real-time anomaly detection directly over streaming tables.",
      ],
      wellArchitectedScores: {
        operationalExcellence: 90,
        security: 93,
        reliability: 95,
        performanceEfficiency: 96,
        costOptimization: 85,
      },
      diagramNodes: [
        { id: "producers", label: "IoT / Mobile Data Producers", category: "Edge", tier: "Client/Edge", details: "REST/MQTT Events" },
        { id: "pubsub", label: "Pub/Sub Ingestion Topic", category: "AI/Analytics", tier: "Ingress/Security", details: "Streaming Messaging Bus" },
        { id: "dataflow", label: "Dataflow Apache Beam", category: "AI/Analytics", tier: "Compute/App", details: "Windowed Stream Processing" },
        { id: "bigquery", label: "BigQuery Data Lakehouse", category: "Database", tier: "Data/Persistence", details: "Partitioned Warehouse" },
        { id: "gcs_lake", label: "Cloud Storage Raw Archive", category: "Storage", tier: "Data/Persistence", details: "Parquet Historical Store" },
        { id: "looker", label: "Looker Dashboards", category: "AI/Analytics", tier: "Analytics/AI", details: "Real-time BI Visuals" },
      ],
      diagramEdges: [
        { from: "producers", to: "pubsub", label: "Stream Events", protocol: "gRPC / HTTPS" },
        { from: "pubsub", to: "dataflow", label: "Pull Messages", protocol: "gRPC" },
        { from: "dataflow", to: "bigquery", label: "Streaming Writes", protocol: "Storage Write API" },
        { from: "dataflow", to: "gcs_lake", label: "Raw Backup", protocol: "GCS API" },
        { from: "bigquery", to: "looker", label: "SQL Queries", protocol: "JDBC / SQL" },
      ],
    },
  },
];
