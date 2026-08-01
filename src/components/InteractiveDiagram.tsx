import React, { useState } from "react";
import {
  DiagramNode,
  DiagramEdge,
  ArchitectureProposal,
} from "../types/architecture";
import {
  Server,
  Database,
  Cloud,
  Shield,
  Zap,
  Activity,
  Layers,
  Info,
  Maximize2,
  ZoomIn,
  ZoomOut,
  RefreshCw,
  Download,
  Play,
  Pause,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

interface InteractiveDiagramProps {
  proposal: ArchitectureProposal;
}

export const InteractiveDiagram: React.FC<InteractiveDiagramProps> = ({
  proposal,
}) => {
  const [selectedNode, setSelectedNode] = useState<DiagramNode | null>(
    proposal.diagramNodes[0] || null
  );
  const [animateTraffic, setAnimateTraffic] = useState(true);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [layoutMode, setLayoutMode] = useState<"tiers" | "compact">("tiers");

  // Group nodes by Tier
  const tierOrder: DiagramNode["tier"][] = [
    "Client/Edge",
    "Ingress/Security",
    "Compute/App",
    "Data/Persistence",
    "Analytics/AI",
    "Management/Ops",
  ];

  const groupedNodes = tierOrder.map((tier) => ({
    tier,
    nodes: proposal.diagramNodes.filter((node) => node.tier === tier),
  })).filter((group) => group.nodes.length > 0);

  // Category Icon Mapping
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Compute":
        return <Server className="w-5 h-5 text-blue-400" />;
      case "Database":
        return <Database className="w-5 h-5 text-emerald-400" />;
      case "Storage":
        return <Cloud className="w-5 h-5 text-cyan-400" />;
      case "Security":
        return <Shield className="w-5 h-5 text-rose-400" />;
      case "AI/Analytics":
        return <Zap className="w-5 h-5 text-amber-400" />;
      case "Networking":
        return <Layers className="w-5 h-5 text-indigo-400" />;
      case "Operations":
        return <Activity className="w-5 h-5 text-violet-400" />;
      default:
        return <Server className="w-5 h-5 text-blue-400" />;
    }
  };

  const exportSvg = () => {
    const svgElement = document.getElementById("gcp-architecture-svg");
    if (!svgElement) return;
    const svgData = new XMLSerializer().serializeToString(svgElement);
    const svgBlob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" });
    const svgUrl = URL.createObjectURL(svgBlob);
    const downloadLink = document.createElement("a");
    downloadLink.href = svgUrl;
    downloadLink.download = `${proposal.title.replace(/\s+/g, "_")}_diagram.svg`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  return (
    <div className="space-y-4">
      {/* Top Toolbar */}
      <div className="bg-white border border-[#DADCE0] rounded p-3 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center space-x-3">
          <div className="w-7 h-7 rounded bg-[#E8F0FE] text-[#1967D2] flex items-center justify-center font-bold shrink-0">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-semibold text-[#202124] text-xs">GCP Architecture Topology Visualizer</h2>
            <p className="text-[11px] text-[#5F6368]">
              Interactive node graph & protocol dataflow map
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center space-x-2 text-xs">
          <button
            onClick={() => setAnimateTraffic(!animateTraffic)}
            className={`flex items-center space-x-1.5 px-2.5 py-1 rounded text-xs font-medium border transition cursor-pointer ${
              animateTraffic
                ? "bg-[#E6F4EA] border-[#CEEAD6] text-[#137333]"
                : "bg-[#F8F9FA] border-[#DADCE0] text-[#5F6368]"
            }`}
          >
            {animateTraffic ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{animateTraffic ? "Traffic Flowing" : "Traffic Paused"}</span>
          </button>

          <button
            onClick={() => setZoomLevel((z) => Math.min(z + 0.15, 1.4))}
            className="p-1.5 bg-[#F8F9FA] hover:bg-white text-[#3C4043] rounded border border-[#DADCE0] cursor-pointer"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => setZoomLevel((z) => Math.max(z - 0.15, 0.7))}
            className="p-1.5 bg-[#F8F9FA] hover:bg-white text-[#3C4043] rounded border border-[#DADCE0] cursor-pointer"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => setZoomLevel(1)}
            className="p-1.5 bg-[#F8F9FA] hover:bg-white text-[#3C4043] rounded border border-[#DADCE0] cursor-pointer"
            title="Reset Zoom"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={exportSvg}
            className="flex items-center space-x-1.5 px-3 py-1 bg-[#4285F4] hover:bg-[#1A73E8] text-white rounded font-medium text-xs transition cursor-pointer shadow-2xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export SVG</span>
          </button>
        </div>
      </div>

      {/* Main Visualizer Area */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Visual Graph Canvas (3 cols) */}
        <div className="lg:col-span-3 bg-[#202124] border border-[#DADCE0] rounded p-5 relative min-h-[480px] overflow-x-auto shadow-2xs flex flex-col justify-between">
          <div
            className="transition-transform duration-300 space-y-6 origin-top-left"
            style={{ transform: `scale(${zoomLevel})` }}
          >
            {groupedNodes.map((group, gIdx) => (
              <div key={group.tier} className="space-y-2.5">
                <div className="flex items-center space-x-2 border-b border-[#3C4043] pb-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#4285F4]"></span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#BDC1C6]">
                    Tier {gIdx + 1}: {group.tier}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {group.nodes.map((node) => {
                    const isSelected = selectedNode?.id === node.id;
                    return (
                      <div
                        key={node.id}
                        onClick={() => setSelectedNode(node)}
                        className={`p-3.5 rounded border transition-all cursor-pointer relative group ${
                          isSelected
                            ? "bg-[#2D2E31] border-[#4285F4] ring-1 ring-[#4285F4] shadow-md"
                            : "bg-[#2A2B2E] border-[#3C4043] hover:border-[#5F6368] hover:bg-[#323336]"
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="p-1.5 rounded bg-[#202124] border border-[#3C4043]">
                            {getCategoryIcon(node.category)}
                          </div>

                          <span className="text-[9px] uppercase font-bold px-1.5 py-0.5 rounded bg-[#202124] text-[#80868B] border border-[#3C4043]">
                            {node.category}
                          </span>
                        </div>

                        <div className="mt-2.5">
                          <h4 className="font-semibold text-xs text-white group-hover:text-[#8AB4F8] transition-colors">
                            {node.label}
                          </h4>
                          <p className="text-[11px] text-[#BDC1C6] line-clamp-1 mt-0.5">
                            {node.details || `${node.tier} Service`}
                          </p>
                        </div>

                        {/* Node connections count badge */}
                        <div className="mt-2.5 pt-1.5 border-t border-[#3C4043] flex items-center justify-between text-[10px] text-[#80868B]">
                          <span>GCP Resource</span>
                          <span className="text-[#8AB4F8] font-semibold">Inspect →</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Connection Protocol Legend */}
          <div className="mt-6 pt-3 border-t border-[#3C4043] flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#BDC1C6]">
            <div className="flex items-center space-x-3">
              <span className="font-semibold text-white">Data Protocols:</span>
              <span className="flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-[#4285F4]"></span>
                <span>HTTPS / TLS 1.3</span>
              </span>
              <span className="flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-[#34A853]"></span>
                <span>gRPC / Internal</span>
              </span>
              <span className="flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-[#FBBC05]"></span>
                <span>Private Service Connect</span>
              </span>
            </div>

            <div className="text-[10px] text-[#80868B]">
              {proposal.diagramEdges.length} Active Data Pathways
            </div>
          </div>
        </div>

        {/* Node Detail Inspection Sidebar (1 col) */}
        <div className="bg-white border border-[#DADCE0] rounded p-4 shadow-2xs space-y-4">
          {selectedNode ? (
            <div className="space-y-3.5">
              <div className="flex items-center justify-between pb-2.5 border-b border-[#DADCE0]">
                <div className="flex items-center space-x-2">
                  <div className="p-1.5 rounded bg-[#F8F9FA] border border-[#DADCE0]">
                    {getCategoryIcon(selectedNode.category)}
                  </div>
                  <div>
                    <h3 className="font-bold text-[#202124] text-sm">{selectedNode.label}</h3>
                    <span className="text-[11px] text-[#1967D2] font-medium">{selectedNode.tier}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <span className="text-[#5F6368] font-bold block uppercase tracking-wider text-[10px]">
                    GCP Resource Category
                  </span>
                  <span className="text-[#202124] font-medium">{selectedNode.category}</span>
                </div>

                <div>
                  <span className="text-[#5F6368] font-bold block uppercase tracking-wider text-[10px]">
                    Configuration Details
                  </span>
                  <p className="text-[#3C4043] leading-relaxed bg-[#F8F9FA] p-2.5 rounded border border-[#DADCE0] mt-1">
                    {selectedNode.details || "Standard managed GCP resource instance."}
                  </p>
                </div>

                {/* Connected Edges */}
                <div className="space-y-1.5">
                  <span className="text-[#5F6368] font-bold block uppercase tracking-wider text-[10px]">
                    Network Connections
                  </span>
                  <div className="space-y-1">
                    {proposal.diagramEdges
                      .filter(
                        (e) => e.from === selectedNode.id || e.to === selectedNode.id
                      )
                      .map((edge, idx) => (
                        <div
                          key={idx}
                          className="bg-[#F8F9FA] p-2 rounded border border-[#DADCE0] flex items-center justify-between text-[#3C4043]"
                        >
                          <div className="flex items-center space-x-1 overflow-hidden">
                            <span className="text-[#1967D2] font-semibold truncate">
                              {edge.from === selectedNode.id ? "→ To: " + edge.to : "← From: " + edge.from}
                            </span>
                          </div>
                          <span className="text-[9px] px-1.5 py-0.5 rounded bg-white border border-[#DADCE0] text-[#5F6368]">
                            {edge.protocol || "HTTP"}
                          </span>
                        </div>
                      ))}
                  </div>
                </div>

                {/* IAM Security Directive */}
                <div className="bg-[#E8F0FE] border border-[#D2E3FC] p-2.5 rounded space-y-1">
                  <div className="flex items-center space-x-1.5 text-[#1967D2] font-semibold text-xs">
                    <Shield className="w-3.5 h-3.5" />
                    <span>Least Privilege IAM Role</span>
                  </div>
                  <p className="text-[11px] text-[#3C4043] leading-relaxed">
                    Assigned dedicated Service Account with GCP security perimeter constraint.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-[#5F6368] space-y-2">
              <Info className="w-7 h-7 mx-auto text-[#5F6368]" />
              <p className="text-xs">Click any node in the visualizer to inspect specs and IAM configuration.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
