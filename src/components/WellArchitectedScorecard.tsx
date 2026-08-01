import React from "react";
import { WellArchitectedScores, RiskAndTradeoff } from "../types/architecture";
import {
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Award,
  TrendingUp,
  Cpu,
  Lock,
  DollarSign,
  Activity,
} from "lucide-react";

interface WellArchitectedScorecardProps {
  scores: WellArchitectedScores;
  risks: RiskAndTradeoff[];
  futureImprovements: string[];
}

export const WellArchitectedScorecard: React.FC<WellArchitectedScorecardProps> = ({
  scores,
  risks,
  futureImprovements,
}) => {
  const pillars = [
    {
      name: "Operational Excellence",
      score: scores.operationalExcellence,
      icon: <Activity className="w-5 h-5 text-blue-400" />,
      desc: "Automation, CI/CD, IaC, and Cloud Monitoring telemetry.",
    },
    {
      name: "Security & IAM",
      score: scores.security,
      icon: <Lock className="w-5 h-5 text-rose-400" />,
      desc: "Least privilege IAM, CMEK encryption, and VPC Service Controls.",
    },
    {
      name: "Reliability & DR",
      score: scores.reliability,
      icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
      desc: "Multi-zone SLA, active-active failover, and automated backups.",
    },
    {
      name: "Performance Efficiency",
      score: scores.performanceEfficiency,
      icon: <Cpu className="w-5 h-5 text-amber-400" />,
      desc: "Sub-50ms p99 latency, caching at Cloud CDN edge, autoscaling.",
    },
    {
      name: "Cost Optimization",
      score: scores.costOptimization,
      icon: <DollarSign className="w-5 h-5 text-cyan-400" />,
      desc: "Pay-as-you-go, lifecycle archiving, and committed use discounts.",
    },
  ];

  const averageScore = Math.round(
    (scores.operationalExcellence +
      scores.security +
      scores.reliability +
      scores.performanceEfficiency +
      scores.costOptimization) /
      5
  );

  return (
    <div className="space-y-4">
      {/* Top Rating Banner */}
      <div className="bg-white border border-[#DADCE0] rounded p-5 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-[#DADCE0] pb-4">
          <div className="space-y-1 text-center sm:text-left">
            <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 rounded bg-[#E8F0FE] border border-[#D2E3FC] text-[#1967D2] text-[10px] font-bold uppercase tracking-wide">
              <Award className="w-3.5 h-3.5" />
              <span>GCP Well-Architected Framework Audit</span>
            </div>
            <h2 className="text-xl font-bold text-[#202124]">5-Pillar Architecture Scorecard</h2>
            <p className="text-xs text-[#5F6368] max-w-xl">
              Evaluated against official Google Cloud Architecture Framework best practice pillars.
            </p>
          </div>

          <div className="flex items-center space-x-3 bg-[#F8F9FA] p-3 rounded border border-[#DADCE0]">
            <div className="text-center">
              <span className="text-2xl font-light text-[#1967D2]">{averageScore}%</span>
              <span className="block text-[10px] uppercase font-bold text-[#5F6368]">Overall Rating</span>
            </div>
          </div>
        </div>

        {/* 5 Pillar Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {pillars.map((p, idx) => (
            <div key={idx} className="bg-[#F8F9FA] p-3 rounded border border-[#DADCE0] space-y-2">
              <div className="flex items-center justify-between">
                <div className="p-1.5 rounded bg-white border border-[#DADCE0]">{p.icon}</div>
                <span className="text-sm font-bold text-[#202124]">{p.score}%</span>
              </div>

              <div>
                <h3 className="font-semibold text-xs text-[#202124]">{p.name}</h3>
                <p className="text-[11px] text-[#5F6368] mt-0.5 line-clamp-2 leading-tight">{p.desc}</p>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-[#E8EAED] rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-[#4285F4] h-full rounded-full transition-all duration-500"
                  style={{ width: `${p.score}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Risks & Future Improvements Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Risks */}
        <div className="bg-white border border-[#DADCE0] rounded p-4 shadow-2xs space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#5F6368] flex items-center space-x-1.5">
            <AlertTriangle className="w-3.5 h-3.5 text-[#B06000]" />
            <span>Identified Architectural Risks & Trade-offs</span>
          </h3>

          <div className="space-y-2">
            {risks.map((r, idx) => (
              <div key={idx} className="bg-[#F8F9FA] p-2.5 rounded border border-[#DADCE0] space-y-1 text-xs">
                <div className="flex items-center justify-between font-semibold text-[#202124]">
                  <span>{r.risk}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-[#FEF7E0] text-[#B06000] border border-[#FEEFC3]">
                    Impact: {r.impact}
                  </span>
                </div>
                <p className="text-[#5F6368]">
                  <strong className="text-[#3C4043]">Mitigation: </strong>{r.mitigation}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Future Improvements */}
        <div className="bg-white border border-[#DADCE0] rounded p-4 shadow-2xs space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#5F6368] flex items-center space-x-1.5">
            <TrendingUp className="w-3.5 h-3.5 text-[#137333]" />
            <span>Recommended Future Enhancements</span>
          </h3>

          <div className="space-y-2">
            {futureImprovements.map((item, idx) => (
              <div key={idx} className="bg-[#F8F9FA] p-2.5 rounded border border-[#DADCE0] text-xs text-[#3C4043] flex items-start space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#34A853] shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
