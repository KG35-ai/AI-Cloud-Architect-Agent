import React, { useState } from "react";
import { GcloudCommand } from "../types/architecture";
import { Terminal, Copy, Check, Play, Info } from "lucide-react";

interface GcloudTerminalProps {
  commands: GcloudCommand[];
}

export const GcloudTerminal: React.FC<GcloudTerminalProps> = ({ commands }) => {
  const [copied, setCopied] = useState(false);

  const fullScript = commands.map((c) => `# ${c.description}\n${c.command}`).join("\n\n");

  const copyFullScript = () => {
    navigator.clipboard.writeText(fullScript);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      <div className="bg-white border border-[#DADCE0] rounded p-4 sm:p-5 shadow-2xs space-y-4">
        <div className="flex items-center justify-between border-b border-[#DADCE0] pb-3">
          <div className="flex items-center space-x-2.5">
            <div className="w-7 h-7 rounded bg-[#FEF7E0] text-[#B06000] border border-[#FEEFC3] flex items-center justify-center font-bold">
              <Terminal className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-bold text-[#202124] text-xs">14. Google Cloud SDK (gcloud CLI Commands)</h2>
              <p className="text-[11px] text-[#5F6368]">Cloud Shell executable shell commands</p>
            </div>
          </div>

          <button
            onClick={copyFullScript}
            className="flex items-center space-x-1.5 px-3 py-1.5 bg-[#4285F4] hover:bg-[#1A73E8] text-white font-medium rounded text-xs transition cursor-pointer shadow-2xs"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? "Copied Script" : "Copy Full gcloud Script"}</span>
          </button>
        </div>

        {/* Terminal Window */}
        <div className="bg-[#202124] rounded border border-[#DADCE0] p-4 font-mono text-xs shadow-2xs space-y-4 overflow-x-auto">
          <div className="flex items-center justify-between border-b border-[#3C4043] pb-2 text-[10px] text-[#BDC1C6]">
            <div className="flex items-center space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#EA4335] inline-block"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#FBBC05] inline-block"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#34A853] inline-block"></span>
              <span className="ml-1.5 font-bold text-[#E8EAED]">Google Cloud Shell — bash</span>
            </div>
            <span>gcloud CLI v480.0.0</span>
          </div>

          <div className="space-y-4">
            {commands.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="text-[#FDD663] font-semibold flex items-center space-x-1.5 text-[11px]">
                  <Info className="w-3.5 h-3.5 text-[#FDD663] shrink-0" />
                  <span>Step {idx + 1}: {item.description}</span>
                </div>
                <div className="bg-[#2A2B2E] border border-[#3C4043] p-3 rounded text-white leading-relaxed overflow-x-auto">
                  <span className="text-[#81C995] select-none">$ </span>
                  <pre className="inline text-[#E8EAED]">
                    <code>{item.command}</code>
                  </pre>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
