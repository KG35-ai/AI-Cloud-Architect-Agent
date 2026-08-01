import React, { useState } from "react";
import {
  Sparkles,
  Zap,
  Shield,
  Layers,
  ArrowRight,
  Server,
  DollarSign,
  Activity,
  Cpu,
  CheckCircle2,
  Info,
} from "lucide-react";
import { ArchitectureRequest } from "../types/architecture";
import { BLUEPRINT_TEMPLATES, BlueprintTemplate } from "../data/blueprints";

interface ArchitectureFormProps {
  onSubmit: (request: ArchitectureRequest) => void;
  onSelectBlueprint: (blueprint: BlueprintTemplate) => void;
  isGenerating: boolean;
}

export const ArchitectureForm: React.FC<ArchitectureFormProps> = ({
  onSubmit,
  onSelectBlueprint,
  isGenerating,
}) => {
  const [prompt, setPrompt] = useState("");
  const [industry, setIndustry] = useState("Fintech & Banking");
  const [trafficScale, setTrafficScale] = useState("1,000,000 requests/day");
  const [availability, setAvailability] = useState("99.95% Multi-Zone");
  const [budget, setBudget] = useState("Cost Optimized ($500 - $2,000/mo)");
  const [compliance, setCompliance] = useState("SOC2 & PCI-DSS Level 1");
  const [preferredServices, setPreferredServices] = useState(
    "Cloud Run, Cloud SQL PostgreSQL, Cloud Storage, Vertex AI, Cloud Armor"
  );
  const [environment, setEnvironment] = useState<"development" | "staging" | "production">("production");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    onSubmit({
      prompt,
      industry,
      trafficScale,
      availability,
      budget,
      compliance,
      preferredServices,
      environment,
    });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Hero Banner */}
      <div className="text-center space-y-3 pt-2">
        <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 rounded bg-[#E8F0FE] border border-[#D2E3FC] text-[#1967D2] text-[10px] font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Google Cloud Solution Architecture Engine</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-medium text-[#202124] tracking-tight">
          Design Production-Grade <span className="text-[#1967D2] font-semibold">Google Cloud Solutions</span>
        </h1>
        <p className="text-[#5F6368] max-w-2xl mx-auto text-xs leading-relaxed">
          Describe your business problem or technical requirements. The AI Cloud Architect generates full 18-section architecture proposals, interactive node visualizers, Terraform HCL, gcloud commands, and Kubernetes manifests.
        </p>
      </div>

      {/* Blueprint Quick Templates Selection */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold text-[#5F6368] uppercase tracking-wider flex items-center space-x-2">
            <Zap className="w-3.5 h-3.5 text-[#B06000]" />
            <span>Instant GCP Architectural Blueprints</span>
          </h2>
          <span className="text-[11px] text-[#5F6368]">Click to load pre-built solution</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {BLUEPRINT_TEMPLATES.map((bp) => (
            <div
              key={bp.id}
              onClick={() => onSelectBlueprint(bp)}
              className="bg-white hover:bg-[#F8F9FA] border border-[#DADCE0] hover:border-[#4285F4] rounded p-4 cursor-pointer transition-all duration-150 group flex flex-col justify-between shadow-2xs relative overflow-hidden"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-[#E8F0FE] text-[#1967D2] border border-[#D2E3FC]">
                    {bp.category}
                  </span>
                  <span className="text-[11px] text-[#5F6368] font-medium">{bp.badge}</span>
                </div>

                <h3 className="font-semibold text-[#202124] text-sm group-hover:text-[#1967D2] transition-colors">
                  {bp.name}
                </h3>

                <p className="text-xs text-[#5F6368] line-clamp-3 leading-relaxed">
                  {bp.description}
                </p>
              </div>

              <div className="pt-3 mt-3 border-t border-[#DADCE0] flex items-center justify-between text-xs text-[#1967D2] font-medium group-hover:text-[#1A73E8]">
                <span>Inspect Architecture</span>
                <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Request Form */}
      <form onSubmit={handleSubmit} className="bg-white border border-[#DADCE0] rounded p-5 sm:p-6 shadow-2xs space-y-5">
        <div className="flex items-center space-x-3 pb-3 border-b border-[#DADCE0]">
          <div className="w-7 h-7 rounded bg-[#E8F0FE] text-[#1967D2] flex items-center justify-center">
            <Cpu className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-[#202124]">Custom Solution Architect Prompt</h2>
            <p className="text-[11px] text-[#5F6368]">Specify your business problem, scale targets, or technical goals</p>
          </div>
        </div>

        {/* Requirements Textarea */}
        <div className="space-y-1.5">
          <label className="block text-[11px] font-bold text-[#5F6368] uppercase tracking-wide">
            Problem Statement & Technical Requirements <span className="text-[#D93025]">*</span>
          </label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={4}
            required
            placeholder="e.g. Design a multi-region highly available microservices platform for video streaming with automated transcoding, Cloud CDN caching, global load balancing, PostgreSQL persistence, and Vertex AI recommendation pipeline..."
            className="w-full bg-[#F8F9FA] border border-[#DADCE0] rounded p-3 text-xs text-[#202124] placeholder-[#5F6368] focus:bg-white focus:border-[#4285F4] focus:outline-none transition font-sans"
          />
        </div>

        {/* Parameters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
          {/* Target Environment */}
          <div className="space-y-1">
            <label className="block text-[11px] font-bold text-[#5F6368]">Target Environment</label>
            <select
              value={environment}
              onChange={(e) => setEnvironment(e.target.value as any)}
              className="w-full bg-[#F8F9FA] border border-[#DADCE0] rounded px-3 py-1.5 text-xs text-[#202124] focus:bg-white focus:border-[#4285F4] focus:outline-none"
            >
              <option value="production">Production (High Availability)</option>
              <option value="staging">Staging / Pre-Prod</option>
              <option value="development">Development / Sandbox</option>
            </select>
          </div>

          {/* Industry */}
          <div className="space-y-1">
            <label className="block text-[11px] font-bold text-[#5F6368]">Industry / Domain</label>
            <select
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="w-full bg-[#F8F9FA] border border-[#DADCE0] rounded px-3 py-1.5 text-xs text-[#202124] focus:bg-white focus:border-[#4285F4] focus:outline-none"
            >
              <option value="Fintech & Banking">Fintech & Banking</option>
              <option value="E-Commerce & Retail">E-Commerce & Retail</option>
              <option value="Healthcare & Life Sciences">Healthcare & Life Sciences</option>
              <option value="GenAI & Machine Learning">GenAI & Machine Learning</option>
              <option value="Gaming & Real-time Media">Gaming & Real-time Media</option>
              <option value="SaaS & Enterprise B2B">SaaS & Enterprise B2B</option>
              <option value="IoT & Smart Devices">IoT & Smart Devices</option>
            </select>
          </div>

          {/* Scale */}
          <div className="space-y-1">
            <label className="block text-[11px] font-bold text-[#5F6368]">Expected Scale / Traffic</label>
            <input
              type="text"
              value={trafficScale}
              onChange={(e) => setTrafficScale(e.target.value)}
              placeholder="e.g. 10,000 QPS / 5M daily users"
              className="w-full bg-[#F8F9FA] border border-[#DADCE0] rounded px-3 py-1.5 text-xs text-[#202124] focus:bg-white focus:border-[#4285F4] focus:outline-none"
            />
          </div>

          {/* Availability SLA */}
          <div className="space-y-1">
            <label className="block text-[11px] font-bold text-[#5F6368]">High Availability Target</label>
            <select
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              className="w-full bg-[#F8F9FA] border border-[#DADCE0] rounded px-3 py-1.5 text-xs text-[#202124] focus:bg-white focus:border-[#4285F4] focus:outline-none"
            >
              <option value="99.999% Multi-Region Active-Active">99.999% Multi-Region Active-Active</option>
              <option value="99.95% Multi-Zone Fault Tolerant">99.95% Multi-Zone Fault Tolerant</option>
              <option value="99.9% Single Region Regional SLA">99.9% Single Region Regional SLA</option>
              <option value="Standard Single-Zone Development">Standard Single-Zone Development</option>
            </select>
          </div>

          {/* Budget Constraint */}
          <div className="space-y-1">
            <label className="block text-[11px] font-bold text-[#5F6368]">Monthly Budget Target</label>
            <input
              type="text"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              placeholder="e.g. Cost Optimized ($500 - $1,500/mo)"
              className="w-full bg-[#F8F9FA] border border-[#DADCE0] rounded px-3 py-1.5 text-xs text-[#202124] focus:bg-white focus:border-[#4285F4] focus:outline-none"
            />
          </div>

          {/* Compliance */}
          <div className="space-y-1">
            <label className="block text-[11px] font-bold text-[#5F6368]">Compliance & Security</label>
            <input
              type="text"
              value={compliance}
              onChange={(e) => setCompliance(e.target.value)}
              placeholder="e.g. SOC2, HIPAA, PCI-DSS Level 1"
              className="w-full bg-[#F8F9FA] border border-[#DADCE0] rounded px-3 py-1.5 text-xs text-[#202124] focus:bg-white focus:border-[#4285F4] focus:outline-none"
            />
          </div>
        </div>

        {/* Preferred Services */}
        <div className="space-y-1">
          <label className="block text-[11px] font-bold text-[#5F6368]">Preferred GCP Products / Constraints</label>
          <input
            type="text"
            value={preferredServices}
            onChange={(e) => setPreferredServices(e.target.value)}
            placeholder="e.g. Cloud Run, GKE, Cloud SQL, BigQuery, Vertex AI, Firestore"
            className="w-full bg-[#F8F9FA] border border-[#DADCE0] rounded px-3 py-1.5 text-xs text-[#202124] focus:bg-white focus:border-[#4285F4] focus:outline-none"
          />
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isGenerating || !prompt.trim()}
            className={`w-full py-2.5 px-4 rounded font-medium text-xs text-white bg-[#4285F4] hover:bg-[#1A73E8] shadow-2xs transition flex items-center justify-center space-x-2 ${
              isGenerating ? "opacity-60 cursor-not-allowed" : "cursor-pointer"
            }`}
          >
            {isGenerating ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Architecting GCP Solution with Gemini...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-white" />
                <span>Generate Production Architecture Proposal</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
