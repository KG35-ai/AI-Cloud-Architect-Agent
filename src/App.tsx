import React, { useState } from "react";
import { ArchitectureProposal, ArchitectureRequest } from "./types/architecture";
import { BlueprintTemplate, BLUEPRINT_TEMPLATES } from "./data/blueprints";
import { Navbar } from "./components/Navbar";
import { ArchitectureForm } from "./components/ArchitectureForm";
import { ArchitectureReport } from "./components/ArchitectureReport";
import { InteractiveDiagram } from "./components/InteractiveDiagram";
import { CostCalculator } from "./components/CostCalculator";
import { TerraformViewer } from "./components/TerraformViewer";
import { GcloudTerminal } from "./components/GcloudTerminal";
import { WellArchitectedScorecard } from "./components/WellArchitectedScorecard";
import { RefineArchitectModal } from "./components/RefineArchitectModal";
import { AlertCircle, CheckCircle, Sparkles } from "lucide-react";

export default function App() {
  const [currentProposal, setCurrentProposal] = useState<ArchitectureProposal | null>(
    BLUEPRINT_TEMPLATES[0].sampleProposal
  );
  const [activeTab, setActiveTab] = useState<string>("overview");
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isRefineModalOpen, setIsRefineModalOpen] = useState<boolean>(false);
  const [notification, setNotification] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleGenerateArchitecture = async (request: ArchitectureRequest) => {
    setIsGenerating(true);
    setErrorMsg(null);

    try {
      const response = await fetch("/api/architect/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      });

      const json = await response.json();

      if (!response.ok || !json.success) {
        throw new Error(json.error || "Failed to generate architecture proposal.");
      }

      setCurrentProposal(json.data);
      setActiveTab("overview");
      showNotification("GCP Architecture Proposal successfully generated!");
    } catch (err: any) {
      console.error("Architect generation error:", err);
      setErrorMsg(err.message || "An unexpected error occurred while communicating with Gemini API.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSelectBlueprint = (blueprint: BlueprintTemplate) => {
    setCurrentProposal(blueprint.sampleProposal);
    setActiveTab("overview");
    showNotification(`Loaded blueprint: ${blueprint.name}`);
  };

  const handleExportJson = () => {
    if (!currentProposal) return;
    const jsonStr = JSON.stringify(currentProposal, null, 2);
    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${currentProposal.title.replace(/\s+/g, "_")}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showNotification("Exported Architecture JSON!");
  };

  const handleExportMarkdown = () => {
    if (!currentProposal) return;
    const mdContent = `# ${currentProposal.title}

## Executive Summary
${currentProposal.summary}

## 2. Solution Requirements
${currentProposal.requirements.map((r) => `- ${r}`).join("\n")}

## 3. Recommended Google Cloud Services
${currentProposal.recommendedServices
  .map((s) => `### ${s.name} (${s.category})\n${s.reasoning}`)
  .join("\n\n")}

## 4. Architecture Overview
${currentProposal.architectureOverview}

## 5. Security & IAM Considerations
${currentProposal.securityConsiderations.map((s) => `- ${s}`).join("\n")}

## 6. Networking Design
${currentProposal.networkingDesign}

## 7. Storage Strategy
${currentProposal.storageStrategy}

## 8. Database Recommendation
${currentProposal.databaseRecommendation}

## 9. Deployment Strategy
${currentProposal.deploymentStrategy}

## 10. Monitoring & Logging
${currentProposal.monitoringLogging}

## 11. Disaster Recovery
${currentProposal.disasterRecovery}

## 12. Estimated Monthly Cost: $${currentProposal.costEstimate.totalMonthlyUsd}/month USD
### Cost Breakdown
${currentProposal.costEstimate.breakdown
  .map((b) => `- **${b.service}**: $${b.costUsd} (${b.details || b.unit})`)
  .join("\n")}

## 13. Terraform HCL Code
\`\`\`hcl
${currentProposal.terraformHcl.mainTf}
\`\`\`

## 14. gcloud CLI Commands
\`\`\`bash
${currentProposal.gcloudCommands.map((c) => `# ${c.description}\n${c.command}`).join("\n\n")}
\`\`\`

## 15. Kubernetes YAML
\`\`\`yaml
${currentProposal.kubernetesYaml || "# N/A"}
\`\`\`

## 16. CI/CD Pipeline
\`\`\`yaml
${currentProposal.cicdPipeline}
\`\`\`

## 17. Risks & Trade-offs
${currentProposal.risksAndTradeoffs
  .map((r) => `- **${r.risk}** (Impact: ${r.impact}): ${r.mitigation}`)
  .join("\n")}

## 18. Future Improvements
${currentProposal.futureImprovements.map((i) => `- ${i}`).join("\n")}
`;

    const blob = new Blob([mdContent], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${currentProposal.title.replace(/\s+/g, "_")}_Report.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showNotification("Exported Markdown Architecture Report!");
  };

  return (
    <div className="min-h-screen bg-[#F1F3F4] text-[#202124] font-sans selection:bg-[#4285F4] selection:text-white flex flex-col">
      {/* Top Navbar */}
      <Navbar
        currentProposal={currentProposal}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onNewProposal={() => setCurrentProposal(null)}
        onExportJson={handleExportJson}
        onExportMarkdown={handleExportMarkdown}
        isGenerating={isGenerating}
      />

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Error Alert */}
        {errorMsg && (
          <div className="bg-[#FCE8E6] border border-[#FAD2CF] p-3.5 rounded flex items-start space-x-3 text-[#C5221F] text-xs">
            <AlertCircle className="w-4 h-4 text-[#D93025] shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <span className="font-bold block text-xs">Architecture Generation Failure</span>
              <p>{errorMsg}</p>
            </div>
          </div>
        )}

        {/* Notification Toast */}
        {notification && (
          <div className="fixed bottom-10 right-6 z-50 bg-white border border-[#DADCE0] text-[#202124] px-3.5 py-2.5 rounded shadow-lg flex items-center space-x-2 text-xs font-medium">
            <CheckCircle className="w-4 h-4 text-[#34A853]" />
            <span>{notification}</span>
          </div>
        )}

        {/* Form View (when no current proposal or resetting) */}
        {!currentProposal ? (
          <ArchitectureForm
            onSubmit={handleGenerateArchitecture}
            onSelectBlueprint={handleSelectBlueprint}
            isGenerating={isGenerating}
          />
        ) : (
          <div>
            {/* Active Tab Views */}
            {activeTab === "overview" && (
              <ArchitectureReport
                proposal={currentProposal}
                onRefineRequest={() => setIsRefineModalOpen(true)}
              />
            )}

            {activeTab === "diagram" && (
              <InteractiveDiagram proposal={currentProposal} />
            )}

            {activeTab === "cost" && (
              <CostCalculator costEstimate={currentProposal.costEstimate} />
            )}

            {activeTab === "terraform" && (
              <TerraformViewer
                terraformHcl={currentProposal.terraformHcl}
                title={currentProposal.title}
              />
            )}

            {activeTab === "gcloud" && (
              <GcloudTerminal commands={currentProposal.gcloudCommands} />
            )}

            {activeTab === "scorecard" && (
              <WellArchitectedScorecard
                scores={currentProposal.wellArchitectedScores}
                risks={currentProposal.risksAndTradeoffs}
                futureImprovements={currentProposal.futureImprovements}
              />
            )}
          </div>
        )}
      </main>

      {/* Architect Refine Modal */}
      {currentProposal && (
        <RefineArchitectModal
          proposal={currentProposal}
          isOpen={isRefineModalOpen}
          onClose={() => setIsRefineModalOpen(false)}
        />
      )}

      {/* Bottom Console Status Bar Footer */}
      <footer className="h-8 bg-white border-t border-[#DADCE0] px-4 sm:px-6 flex items-center justify-between text-[10px] text-[#5F6368] shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <span className="font-semibold text-[#202124]">Engine:</span>
            <span className="text-[#1967D2] font-medium">Gemini 3.6 Flash</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="font-semibold text-[#202124]">Region:</span>
            <span>us-central1 (Iowa)</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span>Terraform v1.5.0</span>
          <span>gcloud CLI v480.0.0</span>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 bg-[#34A853] rounded-full"></div>
            <span className="font-medium text-[#202124]">Architect Agent Connected</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
