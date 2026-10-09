import React, { useState } from 'react';
import { 
  Network, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  ShieldCheck, 
  CheckCircle2, 
  Globe, 
  Smartphone, 
  Mail, 
  Phone, 
  Server, 
  CreditCard, 
  UserX, 
  Building2, 
  Link2
} from 'lucide-react';
import { useRisk } from '../context/RiskContext';
import { GraphNode, EntityType, RiskSeverity } from '../types/risk';

export const RiskGraphView: React.FC = () => {
  const { 
    nodes, 
    edges, 
    mitigationApplied, 
    applyMitigation,
    setActiveTab 
  } = useRisk();

  const [selectedNode, setSelectedNode] = useState<GraphNode>(nodes[1] || nodes[0]); // Default to @ABC_Bank_Support
  const [hoveredNode, setHoveredNode] = useState<GraphNode | null>(null);
  const [filterType, setFilterType] = useState<string>('ALL');
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  const visibleNodes = nodes.filter(n => {
    if (filterType === 'ALL') return true;
    return n.type === filterType;
  });

  const getNodeColor = (severity: RiskSeverity, isMitigated?: boolean) => {
    if (isMitigated) return { fill: '#DCFCE7', stroke: '#16A34A', text: '#166534' }; // Green Safe
    switch (severity) {
      case 'CRITICAL': return { fill: '#FEE2E2', stroke: '#DC2626', text: '#991B1B' }; // Red Critical
      case 'HIGH': return { fill: '#FEF3C7', stroke: '#F59E0B', text: '#92400E' }; // Amber Warning
      case 'MEDIUM': return { fill: '#EFF6FF', stroke: '#3B82F6', text: '#1E40AF' }; // Bright Blue
      default: return { fill: '#EFF6FF', stroke: '#2563EB', text: '#1E40AF' }; // Royal Blue
    }
  };

  const getNodeIcon = (type: EntityType) => {
    switch (type) {
      case 'brand': return <Building2 className="w-4 h-4 text-[#16A34A]" />;
      case 'fake_profile': return <UserX className="w-4 h-4 text-[#DC2626]" />;
      case 'fake_website': return <Globe className="w-4 h-4 text-[#DC2626]" />;
      case 'phishing_url': return <Link2 className="w-4 h-4 text-[#F59E0B]" />;
      case 'malicious_app': return <Smartphone className="w-4 h-4 text-purple-600" />;
      case 'scam_account': return <UserX className="w-4 h-4 text-[#F59E0B]" />;
      case 'phone_number': return <Phone className="w-4 h-4 text-[#2563EB]" />;
      case 'email': return <Mail className="w-4 h-4 text-[#2563EB]" />;
      case 'asn_host': return <Server className="w-4 h-4 text-[#64748B]" />;
      case 'payment_mule': return <CreditCard className="w-4 h-4 text-[#DC2626]" />;
      default: return <Network className="w-4 h-4 text-[#2563EB]" />;
    }
  };

  const getConnectedNodes = (nodeId: string) => {
    const connectedIds = edges
      .filter(e => e.source === nodeId || e.target === nodeId)
      .map(e => e.source === nodeId ? e.target : e.source);

    return nodes.filter(n => connectedIds.includes(n.id));
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200 pb-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172033] dark:text-white tracking-tight">
              Digital Risk Graph
            </h1>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#EFF6FF] dark:bg-blue-950/70 text-[#2563EB] dark:text-blue-300 border border-blue-200 dark:border-blue-800">
              Interactive Topology
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#64748B] dark:text-slate-300 mt-1">
            Discover technical relationships, shared hosting infrastructure, and syndicate meshes across digital entities.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {!mitigationApplied ? (
            <button
              onClick={() => applyMitigation()}
              className="btn-hover flex items-center gap-2 px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold shadow-xs cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 stroke-[2.5]" />
              <span>Mitigate Syndicate Mesh</span>
            </button>
          ) : (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-[#16A34A] border border-emerald-200 text-xs font-bold">
              <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
              <span>Network Mitigated (28/100)</span>
            </div>
          )}
        </div>
      </div>

      {/* Main Graph Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Interactive Canvas Area (8 cols) */}
        <div className="lg:col-span-8 p-5 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs relative min-h-[580px] flex flex-col justify-between">
          
          {/* Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800 z-10">
            {/* Filters */}
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="text-[#64748B] text-[11px] mr-1">Filter:</span>
              {['ALL', 'fake_profile', 'fake_website', 'malicious_app', 'payment_mule'].map((t) => (
                <button
                  key={t}
                  onClick={() => setFilterType(t)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    filterType === t
                      ? 'bg-[#2563EB] text-white shadow-xs'
                      : 'bg-slate-50 dark:bg-slate-800 text-[#64748B] hover:text-[#2563EB] border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {t === 'ALL' ? 'All Entities' : t.replace('_', ' ')}
                </button>
              ))}
            </div>

            {/* Zoom Controls */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => setZoomLevel(prev => Math.min(prev + 0.15, 1.5))}
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[#64748B] hover:text-[#2563EB] cursor-pointer transition-colors"
                title="Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                onClick={() => setZoomLevel(prev => Math.max(prev - 0.15, 0.7))}
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[#64748B] hover:text-[#2563EB] cursor-pointer transition-colors"
                title="Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                onClick={() => setZoomLevel(1)}
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[#64748B] hover:text-[#2563EB] cursor-pointer transition-colors"
                title="Reset View"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* SVG Canvas Area */}
          <div className="relative flex-1 w-full h-[500px] overflow-hidden flex items-center justify-center bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 my-3">
            {/* Hover Tooltip */}
            {hoveredNode && (
              <div 
                className="absolute z-20 px-3 py-2 rounded-xl bg-white dark:bg-[#0B1736] text-[#172033] dark:text-white text-xs shadow-lg pointer-events-none transition-all duration-150 border border-slate-200 dark:border-slate-700"
                style={{ top: `${hoveredNode.y - 70}px`, left: `${hoveredNode.x - 60}px` }}
              >
                <div className="font-bold text-[#2563EB]">{hoveredNode.label}</div>
                <div className="text-[10px] text-[#64748B] dark:text-slate-400 capitalize">{hoveredNode.type.replace('_', ' ')} · Risk {hoveredNode.riskScore}/100</div>
              </div>
            )}

            <svg
              viewBox="0 0 950 580"
              className="w-full h-full transition-transform duration-200"
              style={{ transform: `scale(${zoomLevel})` }}
            >
              {/* Subtle Grid */}
              <pattern id="graphLightGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E2E8F0" strokeWidth="1" className="dark:stroke-slate-800" />
              </pattern>
              <rect width="950" height="580" fill="url(#graphLightGrid)" />

              {/* Connection Edges */}
              {edges.map((e) => {
                const source = nodes.find(n => n.id === e.source);
                const target = nodes.find(n => n.id === e.target);
                if (!source || !target) return null;

                const isConnected = selectedNode.id === e.source || selectedNode.id === e.target;
                const strokeColor = mitigationApplied
                  ? '#16A34A'
                  : isConnected
                  ? '#2563EB'
                  : '#94A3B8';

                return (
                  <g key={e.id}>
                    <line
                      x1={source.x}
                      y1={source.y}
                      x2={target.x}
                      y2={target.y}
                      stroke={strokeColor}
                      strokeWidth={isConnected ? 2.5 : 1.5}
                      strokeDasharray={e.type === 'shares_infrastructure' ? '4 4' : undefined}
                      opacity={isConnected ? 1 : 0.6}
                    />
                    <text
                      x={(source.x + target.x) / 2}
                      y={(source.y + target.y) / 2 - 4}
                      fill="#64748B"
                      fontSize="9"
                      fontFamily="sans-serif"
                      textAnchor="middle"
                    >
                      {e.label}
                    </text>
                  </g>
                );
              })}

              {/* Render Nodes */}
              {visibleNodes.map((n) => {
                const isSelected = selectedNode.id === n.id;
                const colors = getNodeColor(n.severity, mitigationApplied || n.isMitigated);

                return (
                  <g
                    key={n.id}
                    className="cursor-pointer group"
                    onClick={() => setSelectedNode(n)}
                    onMouseEnter={() => setHoveredNode(n)}
                    onMouseLeave={() => setHoveredNode(null)}
                  >
                    {/* Selection Halo */}
                    {isSelected && (
                      <circle
                        cx={n.x}
                        cy={n.y}
                        r="30"
                        fill="transparent"
                        stroke="#2563EB"
                        strokeWidth="2"
                        strokeDasharray="4 2"
                      />
                    )}

                    {/* Threat Ping for high risk */}
                    {n.riskScore >= 80 && !mitigationApplied && (
                      <circle
                        cx={n.x}
                        cy={n.y}
                        r="28"
                        fill="transparent"
                        stroke="#DC2626"
                        strokeWidth="1.5"
                        opacity="0.3"
                      />
                    )}

                    {/* Node Circle */}
                    <circle
                      cx={n.x}
                      cy={n.y}
                      r="20"
                      fill={colors.fill}
                      stroke={colors.stroke}
                      strokeWidth={isSelected ? '3' : '2'}
                      className="transition-all duration-200 group-hover:scale-110"
                    />

                    {/* Inner Score text */}
                    <text
                      x={n.x}
                      y={n.y + 4}
                      fill={colors.text}
                      fontSize="10"
                      fontWeight="bold"
                      textAnchor="middle"
                      fontFamily="sans-serif"
                    >
                      {mitigationApplied && n.riskScore > 30 ? '28' : n.riskScore}
                    </text>

                    {/* Label below node */}
                    <text
                      x={n.x}
                      y={n.y + 36}
                      fill="#172033"
                      fontSize="10"
                      fontWeight={isSelected ? 'bold' : 'normal'}
                      textAnchor="middle"
                      fontFamily="sans-serif"
                      className="dark:fill-slate-200 select-none"
                    >
                      {n.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Clean Legend */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-semibold text-[#64748B]">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 text-[#16A34A] text-[11px]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A]" /> Safe / Mitigated
              </span>
              <span className="flex items-center gap-1.5 text-[#2563EB] text-[11px]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" /> Monitored
              </span>
              <span className="flex items-center gap-1.5 text-[#F59E0B] text-[11px]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" /> High Risk
              </span>
              <span className="flex items-center gap-1.5 text-[#DC2626] text-[11px]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#DC2626]" /> Critical Vector
              </span>
            </div>
            <span className="text-[11px] text-[#2563EB]">Click any node to inspect telemetry</span>
          </div>
        </div>

        {/* Right: Side Inspector Panel (4 cols) */}
        <div className="lg:col-span-4 p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#EFF6FF] dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800 flex items-center justify-center">
                {getNodeIcon(selectedNode.type)}
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] block">
                  Entity Telemetry
                </span>
                <h3 className="text-sm font-bold text-[#172033] dark:text-white truncate max-w-[170px]">
                  {selectedNode.label}
                </h3>
              </div>
            </div>

            <span className={`text-xs font-bold px-2 py-0.5 rounded ${
              selectedNode.riskScore >= 80 && !mitigationApplied
                ? 'bg-red-50 text-[#DC2626] border border-red-200'
                : 'bg-emerald-50 text-[#16A34A] border border-emerald-200'
            }`}>
              {mitigationApplied && selectedNode.riskScore > 30 ? '28/100' : `${selectedNode.riskScore}/100`}
            </span>
          </div>

          {/* Type & Severity */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-[10px] text-[#64748B] dark:text-slate-400">Entity Type</span>
              <div className="font-bold text-[#172033] dark:text-white capitalize mt-0.5">
                {selectedNode.type.replace('_', ' ')}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-[10px] text-[#64748B] dark:text-slate-400">Risk Severity</span>
              <div className="font-bold text-[#DC2626] mt-0.5">
                {mitigationApplied ? 'LOW' : selectedNode.severity}
              </div>
            </div>
          </div>

          {/* Evidence Details */}
          <div className="space-y-1">
            <span className="text-xs font-bold text-[#172033] dark:text-white">
              Forensic Evidence:
            </span>
            <p className="text-xs text-[#64748B] dark:text-slate-300 bg-slate-50 dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800 leading-relaxed font-sans">
              {selectedNode.details}
            </p>
          </div>

          {/* Connected Entities */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-[#172033] dark:text-white">
              Connected Infrastructure ({getConnectedNodes(selectedNode.id).length}):
            </span>
            <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
              {getConnectedNodes(selectedNode.id).map(cn => (
                <div
                  key={cn.id}
                  onClick={() => setSelectedNode(cn)}
                  className="p-2 rounded-xl bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-2 truncate">
                    {getNodeIcon(cn.type)}
                    <span className="text-[#172033] dark:text-slate-200 font-medium truncate">{cn.label}</span>
                  </div>
                  <span className="text-[10px] text-[#2563EB] font-bold">{cn.riskScore}/100</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Action */}
          <div className="p-3 rounded-xl bg-[#EFF6FF] dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 space-y-1">
            <span className="text-[10px] font-bold uppercase text-[#2563EB] block">
              Recommended Action:
            </span>
            <p className="text-xs text-[#172033] dark:text-slate-200 leading-relaxed">
              Submit abuse takedown package to hosting registrar and deploy perimeter DNS sinkhole rule.
            </p>
          </div>

          {/* Quick Attack Simulator Shortcut */}
          <div className="pt-2 flex items-center gap-2">
            <button
              onClick={() => setActiveTab('simulator')}
              className="btn-hover flex-1 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold transition-all cursor-pointer text-center"
            >
              Simulate Lateral Attack Path →
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
