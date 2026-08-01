import React, { useState } from "react";
import { CostEstimate } from "../types/architecture";
import {
  DollarSign,
  TrendingUp,
  Zap,
  CheckCircle,
  HelpCircle,
  Sliders,
  Sparkles,
} from "lucide-react";

interface CostCalculatorProps {
  costEstimate: CostEstimate;
}

export const CostCalculator: React.FC<CostCalculatorProps> = ({
  costEstimate,
}) => {
  const [scaleMultiplier, setScaleMultiplier] = useState<number>(1);

  const scaledTotal = Math.round(costEstimate.totalMonthlyUsd * (1 + (scaleMultiplier - 1) * 0.65));

  return (
    <div className="space-y-4">
      {/* Top Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Total Cost Banner */}
        <div className="bg-white border border-[#DADCE0] rounded p-5 shadow-2xs space-y-2 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#5F6368]">
              Estimated Monthly Total
            </span>
            <div className="p-1.5 rounded bg-[#E6F4EA] text-[#137333] border border-[#CEEAD6]">
              <DollarSign className="w-3.5 h-3.5" />
            </div>
          </div>

          <div className="flex items-baseline space-x-2">
            <span className="text-2xl sm:text-3xl font-light text-[#202124]">${scaledTotal.toLocaleString()}</span>
            <span className="text-xs text-[#5F6368]">/ month USD</span>
          </div>

          <p className="text-[11px] text-[#5F6368]">
            Based on standard GCP regional pricing in us-central1 with pay-as-you-go rates.
          </p>
        </div>

        {/* Scaling Simulator */}
        <div className="bg-white border border-[#DADCE0] rounded p-5 shadow-2xs space-y-3 col-span-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Sliders className="w-4 h-4 text-[#1967D2]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#5F6368]">
                Traffic & Load Scaling Simulator
              </span>
            </div>
            <span className="text-[11px] font-bold text-[#1967D2] bg-[#E8F0FE] px-2.5 py-0.5 rounded border border-[#D2E3FC]">
              {scaleMultiplier}x Baseline Traffic
            </span>
          </div>

          <div className="space-y-2 pt-1">
            <input
              type="range"
              min="1"
              max="10"
              step="1"
              value={scaleMultiplier}
              onChange={(e) => setScaleMultiplier(Number(e.target.value))}
              className="w-full h-1.5 bg-[#E8EAED] rounded appearance-none cursor-pointer accent-[#4285F4]"
            />
            <div className="flex justify-between text-[11px] text-[#5F6368] font-medium">
              <span>1x (1M ops)</span>
              <span>3x</span>
              <span>5x (5M ops)</span>
              <span>8x</span>
              <span>10x Enterprise Scale</span>
            </div>
          </div>
        </div>
      </div>

      {/* Itemized Cost Breakdown Table */}
      <div className="bg-white border border-[#DADCE0] rounded p-4 shadow-2xs space-y-3">
        <div className="flex items-center justify-between border-b border-[#DADCE0] pb-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#5F6368] flex items-center space-x-1.5">
            <DollarSign className="w-3.5 h-3.5 text-[#137333]" />
            <span>12. Itemized Cost Breakdown</span>
          </h3>
          <span className="text-[11px] text-[#5F6368]">
            GCP On-Demand Estimates
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#DADCE0] bg-[#F8F9FA] text-[#5F6368] uppercase text-[10px] font-bold tracking-wider">
                <th className="py-2.5 px-3 font-bold">GCP Service</th>
                <th className="py-2.5 px-3 font-bold">Pricing Metric</th>
                <th className="py-2.5 px-3 font-bold">Capacity / Tier</th>
                <th className="py-2.5 px-3 font-bold text-right">Est. Monthly Cost</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DADCE0] text-[#3C4043]">
              {costEstimate.breakdown.map((item, idx) => {
                const itemScaledCost = Math.round(item.costUsd * (1 + (scaleMultiplier - 1) * 0.65));
                return (
                  <tr key={idx} className="hover:bg-[#F8F9FA] transition-colors">
                    <td className="py-2.5 px-3 font-semibold text-[#202124] flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#4285F4]"></span>
                      <span>{item.service}</span>
                    </td>
                    <td className="py-2.5 px-3 text-[#5F6368]">{item.unit || "Monthly Usage"}</td>
                    <td className="py-2.5 px-3 text-[#5F6368]">{item.details || "Standard Tier"}</td>
                    <td className="py-2.5 px-3 font-semibold text-[#137333] text-right">
                      ${itemScaledCost.toLocaleString()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* GCP Cost Optimization Tips */}
      <div className="bg-white border border-[#DADCE0] rounded p-4 shadow-2xs space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#5F6368] flex items-center space-x-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#B06000]" />
          <span>GCP Cost Optimization Strategies</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {costEstimate.optimizationTips.map((tip, idx) => (
            <div key={idx} className="bg-[#F8F9FA] p-3 rounded border border-[#DADCE0] space-y-1">
              <div className="flex items-center space-x-1.5 text-[#B06000] font-bold text-xs">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>Strategy #{idx + 1}</span>
              </div>
              <p className="text-xs text-[#3C4043] leading-relaxed">{tip}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
