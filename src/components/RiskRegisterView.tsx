import React, { useState } from 'react';
import { 
  Search, 
  Download, 
  Eye, 
  ArrowUpDown, 
  SlidersHorizontal,
  FileSpreadsheet
} from 'lucide-react';
import { useRisk } from '../context/RiskContext';
import { ThreatStatus } from '../types/risk';

export const RiskRegisterView: React.FC = () => {
  const { 
    threats, 
    updateThreatStatus, 
    setSelectedThreatById, 
    setActiveTab 
  } = useRisk();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'score' | 'id' | 'prob'>('score');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const statusOptions: ThreatStatus[] = [
    'Open',
    'Investigating',
    'Contained',
    'Mitigated',
    'Resolved',
    'Monitoring',
  ];

  const categories = Array.from(new Set(threats.map(t => t.category)));

  const handleSort = (field: 'score' | 'id' | 'prob') => {
    if (sortBy === field) {
      setSortOrder(prev => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  const filteredThreats = threats
    .filter(t => {
      const matchesSearch = 
        t.riskId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.owner.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus = statusFilter === 'ALL' || t.status === statusFilter;
      const matchesCategory = categoryFilter === 'ALL' || t.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesCategory;
    })
    .sort((a, b) => {
      let valA = sortBy === 'score' ? a.riskScore : sortBy === 'prob' ? a.probability : a.riskId;
      let valB = sortBy === 'score' ? b.riskScore : sortBy === 'prob' ? b.probability : b.riskId;
      if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
      if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

  const exportCSV = () => {
    const headers = ['ID', 'Threat', 'Category', 'Probability (%)', 'Impact', 'Score', 'Priority', 'Owner', 'Status', 'Recommended Action'];
    const rows = filteredThreats.map(t => [
      t.riskId,
      `"${t.name.replace(/"/g, '""')}"`,
      t.category,
      t.probability,
      t.impact,
      t.riskScore,
      t.priority,
      `"${t.owner}"`,
      t.status,
      `"${t.mitigationPlan[0]?.action || 'Review and take action'}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `TrustGraph360_Risk_Register_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/80 dark:border-slate-800">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Risk Register
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Master repository of correlated digital threats, owner assignments, and lifecycle mitigation states.
          </p>
        </div>

        <button
          onClick={exportCSV}
          className="btn-hover flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-[#0B1736] hover:bg-slate-50 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800 text-xs font-bold shadow-xs cursor-pointer"
        >
          <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search risk ID, threat, owner..."
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-600"
          />
        </div>

        {/* Filter Dropdowns */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Status */}
          <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
            <span>Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs font-medium focus:outline-none"
            >
              <option value="ALL">All Statuses</option>
              {statusOptions.map(st => <option key={st} value={st}>{st}</option>)}
            </select>
          </div>

          {/* Category */}
          <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
            <span>Category:</span>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs font-medium focus:outline-none"
            >
              <option value="ALL">All Categories</option>
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Master Data Table */}
      <div className="p-2 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-900/60 text-slate-500 dark:text-slate-400 uppercase font-bold text-[10px] tracking-wider border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="py-3 px-3 cursor-pointer select-none" onClick={() => handleSort('id')}>
                  <div className="flex items-center gap-1">
                    <span>ID</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="py-3 px-3">Threat</th>
                <th className="py-3 px-3">Category</th>
                <th className="py-3 px-3 text-center cursor-pointer select-none" onClick={() => handleSort('prob')}>
                  <div className="flex items-center justify-center gap-1">
                    <span>Probability</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="py-3 px-3 text-center">Impact</th>
                <th className="py-3 px-3 text-center cursor-pointer select-none" onClick={() => handleSort('score')}>
                  <div className="flex items-center justify-center gap-1">
                    <span>Score</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="py-3 px-3">Priority</th>
                <th className="py-3 px-3">Owner</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3">Recommended Action</th>
                <th className="py-3 px-3 text-right">Inspect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredThreats.length === 0 ? (
                <tr>
                  <td colSpan={11} className="py-8 text-center text-slate-500">
                    No matching threats found.
                  </td>
                </tr>
              ) : (
                filteredThreats.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                    {/* ID */}
                    <td className="py-3 px-3 font-mono font-bold text-blue-600 dark:text-blue-400 whitespace-nowrap">
                      {t.riskId}
                    </td>

                    {/* Threat */}
                    <td className="py-3 px-3 font-semibold text-slate-900 dark:text-white max-w-[200px]">
                      <div className="truncate">{t.name}</div>
                      <div className="text-[10px] text-slate-400 font-mono font-normal truncate">{t.platform}</div>
                    </td>

                    {/* Category */}
                    <td className="py-3 px-3 text-slate-600 dark:text-slate-300 whitespace-nowrap">
                      {t.category}
                    </td>

                    {/* Probability */}
                    <td className="py-3 px-3 text-center font-mono text-slate-700 dark:text-slate-300 font-semibold">
                      {t.probability}%
                    </td>

                    {/* Impact */}
                    <td className="py-3 px-3 text-center font-semibold whitespace-nowrap">
                      <span className={
                        t.impact === 'Critical' ? 'text-red-600 dark:text-red-400' :
                        t.impact === 'High' ? 'text-amber-600 dark:text-amber-400' :
                        t.impact === 'Medium' ? 'text-yellow-600 dark:text-yellow-400' : 'text-emerald-600'
                      }>
                        {t.impact}
                      </span>
                    </td>

                    {/* Score */}
                    <td className="py-3 px-3 text-center whitespace-nowrap">
                      <span className={`px-2 py-0.5 rounded font-mono font-bold text-[11px] ${
                        t.riskScore >= 80 ? 'bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-400' :
                        t.riskScore >= 60 ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400' :
                        t.riskScore >= 30 ? 'bg-yellow-50 text-yellow-700 dark:bg-yellow-950/60 dark:text-yellow-400' :
                        'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400'
                      }`}>
                        {t.riskScore}
                      </span>
                    </td>

                    {/* Priority */}
                    <td className="py-3 px-3 whitespace-nowrap font-medium text-slate-700 dark:text-slate-300">
                      {t.priority}
                    </td>

                    {/* Owner */}
                    <td className="py-3 px-3 text-slate-500 whitespace-nowrap max-w-[130px] truncate" title={t.owner}>
                      {t.owner}
                    </td>

                    {/* Status Dropdown */}
                    <td className="py-3 px-3 whitespace-nowrap">
                      <select
                        value={t.status}
                        onChange={(e) => updateThreatStatus(t.id, e.target.value as ThreatStatus)}
                        className={`text-[11px] font-bold px-2 py-1 rounded-md border focus:outline-none cursor-pointer ${
                          t.status === 'Mitigated' || t.status === 'Resolved'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
                            : t.status === 'Investigating' || t.status === 'Contained'
                            ? 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800'
                            : 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/60 dark:text-red-300 dark:border-red-800'
                        }`}
                      >
                        {statusOptions.map(st => (
                          <option key={st} value={st} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>

                    {/* Recommended Action */}
                    <td className="py-3 px-3 text-slate-600 dark:text-slate-300 max-w-[200px] truncate" title={t.mitigationPlan[0]?.action}>
                      {t.mitigationPlan[0]?.action || 'Review and take action'}
                    </td>

                    {/* Action */}
                    <td className="py-3 px-3 text-right whitespace-nowrap">
                      <button
                        onClick={() => {
                          setSelectedThreatById(t.id);
                          setActiveTab('scanner');
                        }}
                        className="btn-hover p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-blue-600 dark:text-blue-400 cursor-pointer"
                        title="Inspect Threat"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
