import React, { useState } from "react";
import { TerraformHcl } from "../types/architecture";
import { FileCode, Copy, Check, Download, Layers, Play } from "lucide-react";

interface TerraformViewerProps {
  terraformHcl: TerraformHcl;
  title: string;
}

export const TerraformViewer: React.FC<TerraformViewerProps> = ({
  terraformHcl,
  title,
}) => {
  const [activeFile, setActiveFile] = useState<"main.tf" | "variables.tf" | "outputs.tf">("main.tf");
  const [copied, setCopied] = useState(false);

  const getActiveCode = () => {
    switch (activeFile) {
      case "main.tf":
        return terraformHcl.mainTf;
      case "variables.tf":
        return terraformHcl.variablesTf;
      case "outputs.tf":
        return terraformHcl.outputsTf;
      default:
        return terraformHcl.mainTf;
    }
  };

  const copyCode = () => {
    navigator.clipboard.writeText(getActiveCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadFile = () => {
    const code = getActiveCode();
    const blob = new Blob([code], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = activeFile;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-4">
      <div className="bg-white border border-[#DADCE0] rounded p-4 sm:p-5 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#DADCE0] pb-3">
          <div className="flex items-center space-x-2.5">
            <div className="w-7 h-7 rounded bg-[#E8F0FE] text-[#1967D2] flex items-center justify-center">
              <FileCode className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-bold text-[#202124] text-xs">13. Infrastructure as Code (Terraform HCL)</h2>
              <p className="text-[11px] text-[#5F6368]">Production-ready GCP HashiCorp Terraform modules</p>
            </div>
          </div>

          <div className="flex items-center space-x-2 text-xs">
            <button
              onClick={copyCode}
              className="flex items-center space-x-1.5 px-3 py-1.5 bg-white hover:bg-[#F8F9FA] text-[#3C4043] rounded font-medium border border-[#DADCE0] transition cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#137333]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? "Copied HCL" : "Copy File"}</span>
            </button>

            <button
              onClick={downloadFile}
              className="flex items-center space-x-1.5 px-3 py-1.5 bg-[#4285F4] hover:bg-[#1A73E8] text-white rounded font-medium transition cursor-pointer shadow-2xs"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download {activeFile}</span>
            </button>
          </div>
        </div>

        {/* File Tabs */}
        <div className="flex space-x-1 border-b border-[#DADCE0] text-xs font-semibold">
          <button
            onClick={() => setActiveFile("main.tf")}
            className={`px-3 py-1.5 rounded-t transition border-b-2 cursor-pointer ${
              activeFile === "main.tf"
                ? "bg-[#F8F9FA] text-[#1967D2] border-[#4285F4] font-bold"
                : "text-[#5F6368] border-transparent hover:text-[#202124]"
            }`}
          >
            main.tf
          </button>
          <button
            onClick={() => setActiveFile("variables.tf")}
            className={`px-3 py-1.5 rounded-t transition border-b-2 cursor-pointer ${
              activeFile === "variables.tf"
                ? "bg-[#F8F9FA] text-[#1967D2] border-[#4285F4] font-bold"
                : "text-[#5F6368] border-transparent hover:text-[#202124]"
            }`}
          >
            variables.tf
          </button>
          <button
            onClick={() => setActiveFile("outputs.tf")}
            className={`px-3 py-1.5 rounded-t transition border-b-2 cursor-pointer ${
              activeFile === "outputs.tf"
                ? "bg-[#F8F9FA] text-[#1967D2] border-[#4285F4] font-bold"
                : "text-[#5F6368] border-transparent hover:text-[#202124]"
            }`}
          >
            outputs.tf
          </button>
        </div>

        {/* Code Editor Preview */}
        <div className="relative bg-[#1E1E1E] rounded border border-[#DADCE0] overflow-hidden shadow-2xs">
          <div className="bg-[#323232] px-3.5 py-1.5 flex items-center justify-between border-b border-[#3C3C3C] text-[11px] text-[#CCCCCC]">
            <span className="font-mono text-[#9CDCFE]">{activeFile}</span>
            <span className="text-[10px] text-[#808080]">HashiCorp HCL</span>
          </div>
          <div className="p-4 font-mono text-xs text-[#D4D4D4] overflow-x-auto max-h-[480px]">
            <pre className="leading-relaxed">
              <code>{getActiveCode()}</code>
            </pre>
          </div>
        </div>

        {/* Quick Instructions */}
        <div className="bg-[#F8F9FA] p-3 rounded border border-[#DADCE0] text-xs text-[#5F6368] flex items-center justify-between">
          <span>Run <code className="text-[#1967D2] font-mono font-semibold">terraform init && terraform plan</code> to preview infrastructure changes.</span>
          <span className="text-[10px] uppercase font-bold text-[#5F6368]">HashiCorp HCL v1.5+</span>
        </div>
      </div>
    </div>
  );
};
