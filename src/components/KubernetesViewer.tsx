import React, { useState } from "react";
import { FileCode, Copy, Check, Download, Layers, ShieldCheck } from "lucide-react";

interface KubernetesViewerProps {
  kubernetesYaml?: string;
  cicdPipeline: string;
}

export const KubernetesViewer: React.FC<KubernetesViewerProps> = ({
  kubernetesYaml,
  cicdPipeline,
}) => {
  const [activeTab, setActiveTab] = useState<"k8s" | "cicd">("k8s");
  const [copied, setCopied] = useState(false);

  const getCode = () => (activeTab === "k8s" ? kubernetesYaml || "# Kubernetes YAML not required for purely serverless architecture." : cicdPipeline);

  const copyCode = () => {
    navigator.clipboard.writeText(getCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center font-bold">
              <FileCode className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-white text-base">
                15. Kubernetes Manifests & 16. CI/CD Pipeline
              </h2>
              <p className="text-xs text-slate-400">Kubernetes YAML and GitHub Actions workflow deployment</p>
            </div>
          </div>

          <button
            onClick={copyCode}
            className="flex items-center space-x-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-semibold text-xs transition"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? "Copied Code" : "Copy Manifest"}</span>
          </button>
        </div>

        {/* Tab Selection */}
        <div className="flex space-x-2 border-b border-slate-800 text-xs font-semibold">
          <button
            onClick={() => setActiveTab("k8s")}
            className={`px-4 py-2 rounded-t-lg transition border-b-2 ${
              activeTab === "k8s"
                ? "bg-slate-950 text-blue-400 border-blue-500 font-bold"
                : "text-slate-400 border-transparent hover:text-slate-200"
            }`}
          >
            Kubernetes Manifests (.yaml)
          </button>
          <button
            onClick={() => setActiveTab("cicd")}
            className={`px-4 py-2 rounded-t-lg transition border-b-2 ${
              activeTab === "cicd"
                ? "bg-slate-950 text-blue-400 border-blue-500 font-bold"
                : "text-slate-400 border-transparent hover:text-slate-200"
            }`}
          >
            CI/CD Pipeline (.github/workflows/deploy.yml)
          </button>
        </div>

        {/* Code Display */}
        <div className="bg-slate-950 rounded-xl border border-slate-800 p-5 font-mono text-xs text-slate-200 overflow-x-auto max-h-[500px]">
          <pre className="leading-relaxed">
            <code>{getCode()}</code>
          </pre>
        </div>
      </div>
    </div>
  );
};
