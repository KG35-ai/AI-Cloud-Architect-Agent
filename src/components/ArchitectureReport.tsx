import React, { useState } from "react";
import { ArchitectureProposal } from "../types/architecture";
import {
  BookOpen,
  CheckCircle2,
  ShieldAlert,
  Server,
  Cloud,
  Database,
  Lock,
  Layers,
  HardDrive,
  Activity,
  Terminal,
  FileCode,
  AlertTriangle,
  Sparkles,
  Copy,
  Check,
  Zap,
  ArrowUpRight,
  TrendingUp,
} from "lucide-react";

interface ArchitectureReportProps {
  proposal: ArchitectureProposal;
  onRefineRequest: () => void;
}

export const ArchitectureReport: React.FC<ArchitectureReportProps> = ({
  proposal,
  onRefineRequest,
}) => {
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(id);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header Summary Banner */}
      <div className="bg-white border border-[#DADCE0] rounded p-5 sm:p-6 shadow-2xs relative overflow-hidden space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#DADCE0] pb-4">
          <div className="space-y-1">
            <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 rounded bg-[#E8F0FE] border border-[#D2E3FC] text-[#1967D2] text-[10px] font-bold uppercase tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-[#1967D2]" />
              <span>GCP Verified Architecture Blueprint</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#202124] tracking-tight">
              {proposal.title}
            </h1>
          </div>

          <button
            onClick={onRefineRequest}
            className="self-start sm:self-auto flex items-center space-x-1.5 px-3.5 py-1.5 rounded bg-[#4285F4] hover:bg-[#1A73E8] text-white font-medium text-xs shadow-2xs transition cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-white" />
            <span>Consult / Refine Architecture</span>
          </button>
        </div>

        {/* Executive Summary */}
        <div className="space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#5F6368] flex items-center space-x-1.5">
            <BookOpen className="w-3.5 h-3.5 text-[#1967D2]" />
            <span>1. Executive Summary</span>
          </h2>
          <p className="text-[#3C4043] text-xs leading-relaxed bg-[#F8F9FA] p-4 rounded border border-[#DADCE0]">
            {proposal.summary}
          </p>
        </div>
      </div>

      {/* 2. Requirements & 3. Recommended GCP Services */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Extracted Requirements */}
        <div className="bg-white border border-[#DADCE0] rounded p-4 shadow-2xs space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#5F6368] flex items-center space-x-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#137333]" />
            <span>2. Key Solution Requirements</span>
          </h3>
          <ul className="space-y-2 text-xs text-[#3C4043]">
            {proposal.requirements.map((req, idx) => (
              <li key={idx} className="flex items-start space-x-2 bg-[#F8F9FA] p-2.5 rounded border border-[#DADCE0]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#34A853] mt-1.5 shrink-0"></span>
                <span className="leading-relaxed">{req}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Recommended GCP Services */}
        <div className="bg-white border border-[#DADCE0] rounded p-4 shadow-2xs space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#5F6368] flex items-center space-x-1.5">
            <Server className="w-3.5 h-3.5 text-[#1967D2]" />
            <span>3. Recommended Google Cloud Services</span>
          </h3>
          <div className="space-y-2 max-h-[320px] overflow-y-auto pr-1">
            {proposal.recommendedServices.map((svc, idx) => (
              <div key={idx} className="bg-[#F8F9FA] p-2.5 rounded border border-[#DADCE0] space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-xs text-[#202124]">{svc.name}</span>
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-[#E8F0FE] text-[#1967D2] border border-[#D2E3FC]">
                    {svc.category}
                  </span>
                </div>
                <p className="text-xs text-[#5F6368] leading-relaxed">{svc.reasoning}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Architecture Overview */}
      <div className="bg-white border border-[#DADCE0] rounded p-4 sm:p-5 shadow-2xs space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#5F6368] flex items-center space-x-1.5">
          <Layers className="w-3.5 h-3.5 text-[#1967D2]" />
          <span>4. Architecture Overview</span>
        </h3>
        <p className="text-[#3C4043] text-xs leading-relaxed bg-[#F8F9FA] p-4 rounded border border-[#DADCE0]">
          {proposal.architectureOverview}
        </p>
      </div>

      {/* 5. Security & 6. Networking Design */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Security Considerations */}
        <div className="bg-white border border-[#DADCE0] rounded p-4 shadow-2xs space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#5F6368] flex items-center space-x-1.5">
            <Lock className="w-3.5 h-3.5 text-[#C5221F]" />
            <span>5. Security & IAM Considerations</span>
          </h3>
          <div className="space-y-2 text-xs text-[#3C4043]">
            {proposal.securityConsiderations.map((item, idx) => (
              <div key={idx} className="flex items-start space-x-2 bg-[#F8F9FA] p-2.5 rounded border border-[#DADCE0]">
                <ShieldAlert className="w-3.5 h-3.5 text-[#C5221F] shrink-0 mt-0.5" />
                <span className="leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Networking Design */}
        <div className="bg-white border border-[#DADCE0] rounded p-4 shadow-2xs space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#5F6368] flex items-center space-x-1.5">
            <Layers className="w-3.5 h-3.5 text-[#1967D2]" />
            <span>6. Networking & VPC Topology</span>
          </h3>
          <p className="text-[#3C4043] text-xs leading-relaxed bg-[#F8F9FA] p-3.5 rounded border border-[#DADCE0]">
            {proposal.networkingDesign}
          </p>
        </div>
      </div>

      {/* 7. Storage, 8. Database, 9. Deployment */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-[#DADCE0] rounded p-4 shadow-2xs space-y-2">
          <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#5F6368] flex items-center space-x-1.5">
            <HardDrive className="w-3.5 h-3.5 text-[#B06000]" />
            <span>7. Storage Strategy</span>
          </h4>
          <p className="text-xs text-[#3C4043] leading-relaxed bg-[#F8F9FA] p-3 rounded border border-[#DADCE0]">
            {proposal.storageStrategy}
          </p>
        </div>

        <div className="bg-white border border-[#DADCE0] rounded p-4 shadow-2xs space-y-2">
          <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#5F6368] flex items-center space-x-1.5">
            <Database className="w-3.5 h-3.5 text-[#137333]" />
            <span>8. Database Strategy</span>
          </h4>
          <p className="text-xs text-[#3C4043] leading-relaxed bg-[#F8F9FA] p-3 rounded border border-[#DADCE0]">
            {proposal.databaseRecommendation}
          </p>
        </div>

        <div className="bg-white border border-[#DADCE0] rounded p-4 shadow-2xs space-y-2">
          <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#5F6368] flex items-center space-x-1.5">
            <Zap className="w-3.5 h-3.5 text-[#1967D2]" />
            <span>9. Deployment Strategy</span>
          </h4>
          <p className="text-xs text-[#3C4043] leading-relaxed bg-[#F8F9FA] p-3 rounded border border-[#DADCE0]">
            {proposal.deploymentStrategy}
          </p>
        </div>
      </div>

      {/* 10. Monitoring & 11. Disaster Recovery */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white border border-[#DADCE0] rounded p-4 shadow-2xs space-y-2">
          <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#5F6368] flex items-center space-x-1.5">
            <Activity className="w-3.5 h-3.5 text-[#A142F4]" />
            <span>10. Monitoring & Operations</span>
          </h4>
          <p className="text-xs text-[#3C4043] leading-relaxed bg-[#F8F9FA] p-3.5 rounded border border-[#DADCE0]">
            {proposal.monitoringLogging}
          </p>
        </div>

        <div className="bg-white border border-[#DADCE0] rounded p-4 shadow-2xs space-y-2">
          <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#5F6368] flex items-center space-x-1.5">
            <ShieldAlert className="w-3.5 h-3.5 text-[#C5221F]" />
            <span>11. Disaster Recovery & RPO/RTO</span>
          </h4>
          <p className="text-xs text-[#3C4043] leading-relaxed bg-[#F8F9FA] p-3.5 rounded border border-[#DADCE0]">
            {proposal.disasterRecovery}
          </p>
        </div>
      </div>

      {/* 17. Risks & Trade-offs */}
      <div className="bg-white border border-[#DADCE0] rounded p-4 shadow-2xs space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#5F6368] flex items-center space-x-1.5">
          <AlertTriangle className="w-3.5 h-3.5 text-[#B06000]" />
          <span>17. Technical Risks & Trade-offs</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {proposal.risksAndTradeoffs.map((item, idx) => (
            <div key={idx} className="bg-[#F8F9FA] p-3 rounded border border-[#DADCE0] space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-xs text-[#202124]">{item.risk}</span>
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-[#FEF7E0] text-[#B06000] border border-[#FEEFC3]">
                  Impact: {item.impact}
                </span>
              </div>
              <p className="text-xs text-[#5F6368] leading-relaxed">
                <strong className="text-[#3C4043]">Mitigation: </strong> {item.mitigation}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 18. Future Improvements */}
      <div className="bg-white border border-[#DADCE0] rounded p-4 shadow-2xs space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#5F6368] flex items-center space-x-1.5">
          <TrendingUp className="w-3.5 h-3.5 text-[#137333]" />
          <span>18. Future Roadmap & Optimization</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
          {proposal.futureImprovements.map((item, idx) => (
            <div key={idx} className="bg-[#F8F9FA] p-2.5 rounded border border-[#DADCE0] text-xs text-[#3C4043] flex items-start space-x-2">
              <span className="text-[#34A853] font-bold">✓</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
