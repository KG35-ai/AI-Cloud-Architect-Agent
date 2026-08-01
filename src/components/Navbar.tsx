import React from "react";
import {
  Cloud,
  Sparkles,
  Download,
  BookOpen,
  Layers,
  Terminal,
  ShieldCheck,
  DollarSign,
  Activity,
  FileCode,
  Share2,
} from "lucide-react";
import { ArchitectureProposal } from "../types/architecture";

interface NavbarProps {
  currentProposal: ArchitectureProposal | null;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onNewProposal: () => void;
  onExportJson: () => void;
  onExportMarkdown: () => void;
  isGenerating: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentProposal,
  activeTab,
  setActiveTab,
  onNewProposal,
  onExportJson,
  onExportMarkdown,
  isGenerating,
}) => {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#DADCE0] text-[#202124] shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Brand Logo & Name */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={onNewProposal}>
            <div className="w-8 h-8 rounded bg-[#4285F4] flex items-center justify-center text-white shadow-2xs">
              <Cloud className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="font-semibold text-sm tracking-tight text-[#202124]">
                  Cloud Architect AI
                </h1>
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-[#E6F4EA] text-[#137333] border border-[#CEEAD6]">
                  GCP Workbench
                </span>
              </div>
              <p className="text-[11px] text-[#5F6368] font-medium hidden sm:block">Google Cloud Architecture Studio</p>
            </div>
          </div>

          {/* Navigation Tabs (visible when proposal exists) */}
          {currentProposal && (
            <nav className="hidden lg:flex items-center space-x-1 bg-[#F8F9FA] p-1 rounded border border-[#DADCE0] text-xs">
              <button
                onClick={() => setActiveTab("overview")}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded transition ${
                  activeTab === "overview"
                    ? "bg-[#E8F0FE] text-[#1967D2] font-semibold border border-[#D2E3FC]"
                    : "text-[#5F6368] hover:text-[#202124] hover:bg-white"
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Full Proposal</span>
              </button>

              <button
                onClick={() => setActiveTab("diagram")}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded transition ${
                  activeTab === "diagram"
                    ? "bg-[#E8F0FE] text-[#1967D2] font-semibold border border-[#D2E3FC]"
                    : "text-[#5F6368] hover:text-[#202124] hover:bg-white"
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Architecture Diagram</span>
              </button>

              <button
                onClick={() => setActiveTab("cost")}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded transition ${
                  activeTab === "cost"
                    ? "bg-[#E8F0FE] text-[#1967D2] font-semibold border border-[#D2E3FC]"
                    : "text-[#5F6368] hover:text-[#202124] hover:bg-white"
                }`}
              >
                <DollarSign className="w-3.5 h-3.5 text-[#137333]" />
                <span>Cost & Scaling</span>
              </button>

              <button
                onClick={() => setActiveTab("terraform")}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded transition ${
                  activeTab === "terraform"
                    ? "bg-[#E8F0FE] text-[#1967D2] font-semibold border border-[#D2E3FC]"
                    : "text-[#5F6368] hover:text-[#202124] hover:bg-white"
                }`}
              >
                <FileCode className="w-3.5 h-3.5 text-[#A142F4]" />
                <span>Terraform HCL</span>
              </button>

              <button
                onClick={() => setActiveTab("gcloud")}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded transition ${
                  activeTab === "gcloud"
                    ? "bg-[#E8F0FE] text-[#1967D2] font-semibold border border-[#D2E3FC]"
                    : "text-[#5F6368] hover:text-[#202124] hover:bg-white"
                }`}
              >
                <Terminal className="w-3.5 h-3.5 text-[#B06000]" />
                <span>gcloud CLI</span>
              </button>

              <button
                onClick={() => setActiveTab("scorecard")}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded transition ${
                  activeTab === "scorecard"
                    ? "bg-[#E8F0FE] text-[#1967D2] font-semibold border border-[#D2E3FC]"
                    : "text-[#5F6368] hover:text-[#202124] hover:bg-white"
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#188038]" />
                <span>Well-Architected</span>
              </button>
            </nav>
          )}

          {/* Action Buttons */}
          <div className="flex items-center space-x-2.5">
            {currentProposal ? (
              <>
                <button
                  onClick={onNewProposal}
                  disabled={isGenerating}
                  className="hidden sm:inline-flex items-center space-x-1.5 px-3 py-1.5 rounded border border-[#DADCE0] text-xs font-medium text-[#3C4043] bg-white hover:bg-[#F8F9FA] transition cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#1967D2]" />
                  <span>Design New</span>
                </button>

                <div className="relative group">
                  <button className="flex items-center space-x-1.5 px-3 py-1.5 rounded text-xs font-medium text-white bg-[#4285F4] hover:bg-[#1A73E8] shadow-2xs transition cursor-pointer">
                    <Download className="w-3.5 h-3.5" />
                    <span>Export</span>
                  </button>

                  <div className="absolute right-0 mt-1 w-48 bg-white border border-[#DADCE0] rounded shadow-lg py-1 hidden group-hover:block z-50">
                    <button
                      onClick={onExportMarkdown}
                      className="w-full text-left px-3.5 py-2 text-xs text-[#3C4043] hover:bg-[#F8F9FA] hover:text-[#202124] flex items-center space-x-2 cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-[#1967D2]" />
                      <span>Markdown Report (.md)</span>
                    </button>
                    <button
                      onClick={onExportJson}
                      className="w-full text-left px-3.5 py-2 text-xs text-[#3C4043] hover:bg-[#F8F9FA] hover:text-[#202124] flex items-center space-x-2 cursor-pointer"
                    >
                      <FileCode className="w-3.5 h-3.5 text-[#137333]" />
                      <span>Architecture JSON (.json)</span>
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <span className="flex items-center space-x-2 text-xs text-[#5F6368] bg-[#F8F9FA] px-2.5 py-1 rounded border border-[#DADCE0]">
                <span className="w-2 h-2 rounded-full bg-[#34A853]"></span>
                <span className="font-medium text-[#202124]">Gemini 3.6 Flash Active</span>
              </span>
            )}
          </div>
        </div>

        {/* Mobile Sub-Nav */}
        {currentProposal && (
          <div className="flex lg:hidden overflow-x-auto py-2 border-t border-[#DADCE0] space-x-2 scrollbar-none text-xs">
            <button
              onClick={() => setActiveTab("overview")}
              className={`whitespace-nowrap px-3 py-1 rounded ${
                activeTab === "overview" ? "bg-[#E8F0FE] text-[#1967D2] font-semibold border border-[#D2E3FC]" : "text-[#5F6368]"
              }`}
            >
              Proposal
            </button>
            <button
              onClick={() => setActiveTab("diagram")}
              className={`whitespace-nowrap px-3 py-1 rounded ${
                activeTab === "diagram" ? "bg-[#E8F0FE] text-[#1967D2] font-semibold border border-[#D2E3FC]" : "text-[#5F6368]"
              }`}
            >
              Diagram
            </button>
            <button
              onClick={() => setActiveTab("cost")}
              className={`whitespace-nowrap px-3 py-1 rounded ${
                activeTab === "cost" ? "bg-[#E8F0FE] text-[#1967D2] font-semibold border border-[#D2E3FC]" : "text-[#5F6368]"
              }`}
            >
              Cost & Scaling
            </button>
            <button
              onClick={() => setActiveTab("terraform")}
              className={`whitespace-nowrap px-3 py-1 rounded ${
                activeTab === "terraform" ? "bg-[#E8F0FE] text-[#1967D2] font-semibold border border-[#D2E3FC]" : "text-[#5F6368]"
              }`}
            >
              Terraform
            </button>
            <button
              onClick={() => setActiveTab("gcloud")}
              className={`whitespace-nowrap px-3 py-1 rounded ${
                activeTab === "gcloud" ? "bg-[#E8F0FE] text-[#1967D2] font-semibold border border-[#D2E3FC]" : "text-[#5F6368]"
              }`}
            >
              gcloud CLI
            </button>
            <button
              onClick={() => setActiveTab("scorecard")}
              className={`whitespace-nowrap px-3 py-1 rounded ${
                activeTab === "scorecard" ? "bg-[#E8F0FE] text-[#1967D2] font-semibold border border-[#D2E3FC]" : "text-[#5F6368]"
              }`}
            >
              Scorecard
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
