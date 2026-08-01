import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize Gemini Client
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is missing.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// Health Check API
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    hasApiKey: !!process.env.GEMINI_API_KEY,
    timestamp: new Date().toISOString(),
  });
});

// Architecture Generator API
app.post("/api/architect/generate", async (req, res) => {
  try {
    const {
      prompt,
      industry,
      trafficScale,
      availability,
      budget,
      compliance,
      preferredServices,
      environment = "production",
    } = req.body;

    if (!prompt || typeof prompt !== "string") {
      return res.status(400).json({ error: "Architecture requirements prompt is required." });
    }

    const ai = getGeminiClient();

    const systemInstruction = `You are a Principal Google Cloud Platform (GCP) Solutions Architect.
Your task is to design secure, scalable, reliable, cost-effective, and production-ready cloud architectures on GCP according to strict Google Cloud best practices and the GCP Well-Architected Framework.

CRITICAL INSTRUCTIONS:
1. You MUST generate a comprehensive JSON object that conforms strictly to the provided response schema.
2. The response MUST cover all 18 required GCP architectural sections in detail.
3. Provide production-grade Terraform HCL code, actual working gcloud CLI scripts, valid Kubernetes YAML manifests, and a complete GitHub Actions CI/CD workflow.
4. Provide structured diagram nodes and edges with GCP icons/categories so the interactive visualizer can render a diagram.
5. Provide a realistic itemized monthly cost estimate in USD with cost optimization advice.

GCP Services to consider:
- Compute: Cloud Run, GKE (Google Kubernetes Engine), Compute Engine, Cloud Functions
- Storage & DB: Cloud Storage, Cloud SQL (PostgreSQL/MySQL), Cloud Spanner, Firestore, Bigtable, Memorystore Redis
- Analytics & AI: BigQuery, Pub/Sub, Dataflow, Dataplex, Vertex AI, Looker
- Networking: VPC, Cloud Load Balancing, Cloud Armor, Cloud CDN, Cloud NAT, Interconnect, Private Service Connect
- Security & Ops: IAM, Secret Manager, Cloud KMS, Security Command Center, Cloud Audit Logs, Cloud Monitoring, Cloud Logging`;

    const userPrompt = `
Design an end-to-end GCP architecture for the following project request:

Project Requirements:
${prompt}

Context & Constraints:
- Target Environment: ${environment}
- Industry / Vertical: ${industry || "General Enterprise"}
- Expected Scale / Traffic: ${trafficScale || "1,000,000 requests/day"}
- Target High Availability: ${availability || "99.95% Multi-Region / Multi-Zone"}
- Monthly Budget Constraint: ${budget || "Optimized for cost efficiency"}
- Compliance Frameworks: ${compliance || "Standard Security Best Practices"}
- Preferred/Selected Services: ${preferredServices || "Managed GCP Cloud Native Services"}

Return a complete, highly detailed architectural proposal matching the schema.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: userPrompt,
      config: {
        systemInstruction,
        temperature: 0.2,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            summary: { type: Type.STRING, description: "Executive Summary" },
            requirements: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Extracted Functional & Non-Functional Requirements",
            },
            recommendedServices: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  category: { type: Type.STRING },
                  reasoning: { type: Type.STRING },
                  tier: { type: Type.STRING },
                },
                required: ["name", "category", "reasoning"],
              },
            },
            architectureOverview: { type: Type.STRING },
            securityConsiderations: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            networkingDesign: { type: Type.STRING },
            storageStrategy: { type: Type.STRING },
            databaseRecommendation: { type: Type.STRING },
            deploymentStrategy: { type: Type.STRING },
            monitoringLogging: { type: Type.STRING },
            disasterRecovery: { type: Type.STRING },
            costEstimate: {
              type: Type.OBJECT,
              properties: {
                totalMonthlyUsd: { type: Type.NUMBER },
                breakdown: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      service: { type: Type.STRING },
                      costUsd: { type: Type.NUMBER },
                      unit: { type: Type.STRING },
                      details: { type: Type.STRING },
                    },
                    required: ["service", "costUsd"],
                  },
                },
                optimizationTips: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
              },
              required: ["totalMonthlyUsd", "breakdown", "optimizationTips"],
            },
            terraformHcl: {
              type: Type.OBJECT,
              properties: {
                mainTf: { type: Type.STRING },
                variablesTf: { type: Type.STRING },
                outputsTf: { type: Type.STRING },
              },
              required: ["mainTf", "variablesTf", "outputsTf"],
            },
            gcloudCommands: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  description: { type: Type.STRING },
                  command: { type: Type.STRING },
                },
                required: ["description", "command"],
              },
            },
            kubernetesYaml: { type: Type.STRING },
            cicdPipeline: { type: Type.STRING },
            risksAndTradeoffs: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  risk: { type: Type.STRING },
                  impact: { type: Type.STRING },
                  mitigation: { type: Type.STRING },
                },
                required: ["risk", "impact", "mitigation"],
              },
            },
            futureImprovements: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            wellArchitectedScores: {
              type: Type.OBJECT,
              properties: {
                operationalExcellence: { type: Type.NUMBER },
                security: { type: Type.NUMBER },
                reliability: { type: Type.NUMBER },
                performanceEfficiency: { type: Type.NUMBER },
                costOptimization: { type: Type.NUMBER },
              },
              required: [
                "operationalExcellence",
                "security",
                "reliability",
                "performanceEfficiency",
                "costOptimization",
              ],
            },
            diagramNodes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  label: { type: Type.STRING },
                  category: { type: Type.STRING },
                  iconName: { type: Type.STRING },
                  tier: { type: Type.STRING },
                  details: { type: Type.STRING },
                },
                required: ["id", "label", "category", "tier"],
              },
            },
            diagramEdges: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  from: { type: Type.STRING },
                  to: { type: Type.STRING },
                  label: { type: Type.STRING },
                  protocol: { type: Type.STRING },
                },
                required: ["from", "to", "label"],
              },
            },
          },
          required: [
            "title",
            "summary",
            "requirements",
            "recommendedServices",
            "architectureOverview",
            "securityConsiderations",
            "networkingDesign",
            "storageStrategy",
            "databaseRecommendation",
            "deploymentStrategy",
            "monitoringLogging",
            "disasterRecovery",
            "costEstimate",
            "terraformHcl",
            "gcloudCommands",
            "kubernetesYaml",
            "cicdPipeline",
            "risksAndTradeoffs",
            "futureImprovements",
            "wellArchitectedScores",
            "diagramNodes",
            "diagramEdges",
          ],
        },
      },
    });

    const resultText = response.text || "{}";
    const parsedData = JSON.parse(resultText);

    res.json({ success: true, data: parsedData });
  } catch (error: any) {
    console.error("Error generating architecture:", error);
    res.status(500).json({
      error: error.message || "Failed to generate GCP architecture proposal.",
    });
  }
});

// Refine / Ask Follow-up Questions API
app.post("/api/architect/refine", async (req, res) => {
  try {
    const { currentArchitecture, userQuestion } = req.body;
    if (!currentArchitecture || !userQuestion) {
      return res.status(400).json({ error: "Architecture context and question are required." });
    }

    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `You are the Lead Principal GCP Solutions Architect consulting on an existing architectural proposal.
      
Existing Architecture Overview:
Title: ${currentArchitecture.title}
Summary: ${currentArchitecture.summary}
Services: ${JSON.stringify(currentArchitecture.recommendedServices?.map((s: any) => s.name))}

User Follow-Up Query / Modification Request:
"${userQuestion}"

Provide an authoritative, clear, and actionable response with exact GCP command snippets or configuration changes if requested.`,
      config: {
        systemInstruction: "You are a Google Cloud Solutions Architect providing consulting guidance, code adjustments, and technical trade-off analysis.",
      },
    });

    res.json({ success: true, answer: response.text });
  } catch (error: any) {
    console.error("Error refining architecture:", error);
    res.status(500).json({ error: error.message || "Failed to process follow-up query." });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AI Cloud Architect Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
