import React, { useState, useEffect } from 'react';
import { panchayatApi } from '../../api/panchayatApi';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import {
  Landmark,
  Users,
  Home,
  ShieldCheck,
  Droplets,
  Route as RoadIcon,
  Trash2,
  Lightbulb,
  Workflow,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Building2,
  Calendar,
  Phone,
  ArrowUpRight,
  Sparkles,
  BarChart3
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

export function VillageOverviewPage() {
  const [village, setVillage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedWard, setSelectedWard] = useState(null);

  useEffect(() => {
    panchayatApi.getVillageOverview()
      .then((data) => {
        setVillage(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading || !village) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-primary-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm font-semibold text-slate-500">Loading Grama Panchayat Demographics & Infrastructure Data...</p>
        </div>
      </div>
    );
  }

  const { demographics, infrastructure, wards, officials, publicAssets } = village;

  const wardChartData = wards.map((w) => ({
    name: `Ward ${w.wardNumber}`,
    resolved: w.resolvedComplaints,
    active: w.activeComplaints,
    infraScore: w.infrastructureScore
  }));

  return (
    <div className="w-full space-y-6 pb-12">
      {/* Top Banner: Village Identity */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-primary-950 to-slate-900 text-white p-6 sm:p-8 shadow-soft border border-slate-800">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-bold text-primary-200 border border-white/20">
              <Landmark className="w-3.5 h-3.5" />
              <span>Grama Panchayat Profile • Ludhiana West Mandal</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
              {village.panchayatName}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Administrative overview of {village.villageName} village jurisdiction. Monitoring rural infrastructure,
              household service delivery, and public grievances across {demographics.totalWards} wards.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 shrink-0 text-center">
            <div>
              <span className="text-xl sm:text-2xl font-black">{demographics.totalPopulation.toLocaleString()}</span>
              <p className="text-xs uppercase font-bold text-primary-200">Population</p>
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-black">{demographics.households.toLocaleString()}</span>
              <p className="text-xs uppercase font-bold text-primary-200">Households</p>
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-black">{demographics.registeredAppUsers.toLocaleString()}</span>
              <p className="text-xs uppercase font-bold text-primary-200">App Users</p>
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-black">{demographics.totalWards}</span>
              <p className="text-xs uppercase font-bold text-primary-200">Wards</p>
            </div>
          </div>
        </div>
      </div>

      {/* Panchayat Leadership Cadre */}
      <div className="space-y-3">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-primary-600 dark:text-primary-400" />
          <span>Elected & Administrative Representatives</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {officials.map((off, idx) => (
            <Card key={idx} className="p-4 sm:p-5 flex items-center gap-4 hover:border-primary-500 transition shadow-xs">
              <img
                src={off.avatar}
                alt={off.name}
                className="w-14 h-14 rounded-2xl object-cover border-2 border-primary-500 shrink-0"
              />
              <div className="min-w-0">
                <span className="text-xs font-black uppercase text-primary-600 dark:text-primary-400">
                  {off.designation}
                </span>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">
                  {off.name}
                </h3>
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mt-1">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  <span>{off.phone}</span>
                </div>
                <span className="inline-block mt-1 text-xs font-semibold text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md">
                  {off.term}
                </span>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Village Infrastructure Health Status */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary-600 dark:text-primary-400" />
            <span>Village Infrastructure Health Index</span>
          </h2>
          <span className="text-xs text-slate-500">Live Telemetry & Field Audit Scores</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Water Supply */}
          <Card className="p-4 space-y-3 hover:border-primary-500 transition">
            <div className="flex items-center justify-between">
              <div className="p-2 rounded-xl bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-300">
                <Droplets className="w-5 h-5" />
              </div>
              <Badge variant={infrastructure.waterSupply.status === 'GOOD' ? 'success' : 'warning'}>
                {infrastructure.waterSupply.status}
              </Badge>
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Water Supply</h4>
              <p className="text-xs text-slate-500">{infrastructure.waterSupply.tapConnections} tap connections</p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-500">Functionality</span>
                <span className="text-cyan-600">{infrastructure.waterSupply.functionalPercentage}%</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-cyan-500 h-full rounded-full"
                  style={{ width: `${infrastructure.waterSupply.functionalPercentage}%` }}
                />
              </div>
            </div>
            <p className="text-[11px] text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-2">
              {infrastructure.waterSupply.overheadTanks} Tanks • {infrastructure.waterSupply.activeComplaints} active leak alerts
            </p>
          </Card>

          {/* Road Network */}
          <Card className="p-4 space-y-3 hover:border-primary-500 transition">
            <div className="flex items-center justify-between">
              <div className="p-2 rounded-xl bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                <RoadIcon className="w-5 h-5" />
              </div>
              <Badge variant={infrastructure.roads.status === 'GOOD' ? 'success' : 'warning'}>
                {infrastructure.roads.status}
              </Badge>
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Village Roads</h4>
              <p className="text-xs text-slate-500">{infrastructure.roads.pavedLengthKm} km of {infrastructure.roads.totalLengthKm} km paved</p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-500">Paved Ratio</span>
                <span className="text-amber-600">{infrastructure.roads.functionalPercentage}%</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-amber-500 h-full rounded-full"
                  style={{ width: `${infrastructure.roads.functionalPercentage}%` }}
                />
              </div>
            </div>
            <p className="text-[11px] text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-2">
              {infrastructure.roads.criticalPotholeCount} critical potholes tracked
            </p>
          </Card>

          {/* Streetlighting */}
          <Card className="p-4 space-y-3 hover:border-primary-500 transition">
            <div className="flex items-center justify-between">
              <div className="p-2 rounded-xl bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-300">
                <Lightbulb className="w-5 h-5" />
              </div>
              <Badge variant={infrastructure.streetlights.status === 'GOOD' ? 'success' : 'warning'}>
                {infrastructure.streetlights.status}
              </Badge>
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Street Lighting</h4>
              <p className="text-xs text-slate-500">{infrastructure.streetlights.workingLights} of {infrastructure.streetlights.totalLights} poles glowing</p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-500">Coverage</span>
                <span className="text-yellow-600">{infrastructure.streetlights.functionalPercentage}%</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-yellow-500 h-full rounded-full"
                  style={{ width: `${infrastructure.streetlights.functionalPercentage}%` }}
                />
              </div>
            </div>
            <p className="text-[11px] text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-2">
              {infrastructure.streetlights.solarPoles} Solar Units • {infrastructure.streetlights.blackoutZones} dark zones
            </p>
          </Card>

          {/* Sanitation & Waste */}
          <Card className="p-4 space-y-3 hover:border-primary-500 transition">
            <div className="flex items-center justify-between">
              <div className="p-2 rounded-xl bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                <Trash2 className="w-5 h-5" />
              </div>
              <Badge variant={infrastructure.sanitation.status === 'GOOD' ? 'success' : 'warning'}>
                {infrastructure.sanitation.status}
              </Badge>
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Solid Waste</h4>
              <p className="text-xs text-slate-500">{infrastructure.sanitation.doorToDoorCoverage}% daily door-to-door</p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-500">Waste Clearance</span>
                <span className="text-emerald-600">{infrastructure.sanitation.functionalPercentage}%</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-emerald-500 h-full rounded-full"
                  style={{ width: `${infrastructure.sanitation.functionalPercentage}%` }}
                />
              </div>
            </div>
            <p className="text-[11px] text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-2">
              {infrastructure.sanitation.sanitationWorkersCount} workers • {infrastructure.sanitation.activeGarbageDumps} vulnerable dumps
            </p>
          </Card>

          {/* Drainage System */}
          <Card className="p-4 space-y-3 hover:border-primary-500 transition">
            <div className="flex items-center justify-between">
              <div className="p-2 rounded-xl bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                <Workflow className="w-5 h-5" />
              </div>
              <Badge variant={infrastructure.drainage.status === 'GOOD' ? 'success' : 'warning'}>
                {infrastructure.drainage.status}
              </Badge>
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Drainage & Sewage</h4>
              <p className="text-xs text-slate-500">{infrastructure.drainage.totalLengthKm} km total length</p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-500">Desilted Ratio</span>
                <span className="text-indigo-600">{infrastructure.drainage.functionalPercentage}%</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-indigo-500 h-full rounded-full"
                  style={{ width: `${infrastructure.drainage.functionalPercentage}%` }}
                />
              </div>
            </div>
            <p className="text-[11px] text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-2">
              {infrastructure.drainage.chokedPoints} choke spots • {infrastructure.drainage.monsoonReadiness} monsoon prep
            </p>
          </Card>
        </div>
      </div>

      {/* Ward-Level Complaints & Resolution Chart */}
      <Card className="p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] dark:border-[#334155] pb-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-primary-600 dark:text-primary-400" />
              <span>Ward-Wise Grievance Resolution & Infrastructure Health</span>
            </h3>
            <p className="text-xs text-slate-500">Comparing active issues vs verified resolutions across all 8 village wards</p>
          </div>
          <span className="text-xs font-bold text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-950/60 px-3 py-1 rounded-xl border border-primary-200 dark:border-primary-800">
            Avg Resolution: 89.2%
          </span>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={wardChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#334155',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '12px'
                }}
              />
              <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
              <Bar dataKey="resolved" name="Resolved Complaints" fill="#2563EB" radius={[4, 4, 0, 0]} />
              <Bar dataKey="active" name="Active Issues" fill="#F59E0B" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Ward Details Table */}
      <Card className="p-0 overflow-hidden">
        <div className="p-5 border-b border-[#E2E8F0] dark:border-[#334155] bg-slate-50 dark:bg-slate-900/60 flex items-center justify-between flex-wrap gap-2">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Ward Scorecard & Jurisdiction Register
            </h3>
            <p className="text-xs text-slate-500">Ward member representation, population breakdown, and civic scores</p>
          </div>
          <span className="text-xs font-semibold text-slate-400">Total Wards: {wards.length}</span>
        </div>

        {/* Mobile Ward Scorecard Cards */}
        <div className="md:hidden p-4 space-y-3">
          {wards.map((w) => (
            <div
              key={w.wardNumber}
              className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-[#334155] space-y-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-mono font-bold text-xs text-primary-600 dark:text-primary-400">
                    Ward {w.wardNumber}
                  </span>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">{w.name}</h4>
                  <span className="text-[11px] text-slate-400">{w.keyFacility}</span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-xs text-emerald-600 font-mono block">
                    {w.infrastructureScore}/100
                  </span>
                  <span className="text-[10px] text-slate-400">Infra Score</span>
                </div>
              </div>

              <div className="text-xs space-y-1.5 pt-1 border-t border-slate-200 dark:border-slate-800">
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span className="text-slate-400">Member:</span>
                  <span className="font-semibold">{w.representative}</span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span className="text-slate-400">Population:</span>
                  <span>{w.population.toLocaleString()} ({w.households} homes)</span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span className="text-slate-400">Complaints:</span>
                  <span className="font-bold">
                    <span className="text-amber-600 dark:text-amber-400">{w.activeComplaints} act</span> / <span className="text-primary-600 dark:text-primary-400">{w.resolvedComplaints} res</span>
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span className="text-slate-400">Resolution Rate:</span>
                  <span className="font-mono font-bold text-primary-600">{w.resolutionRate}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 font-extrabold uppercase tracking-wider text-xs">
              <tr>
                <th className="py-3.5 px-4">Ward #</th>
                <th className="py-3.5 px-4">Ward Name & Landmarks</th>
                <th className="py-3.5 px-4">Ward Member</th>
                <th className="py-3.5 px-4">Population</th>
                <th className="py-3.5 px-4">Complaints (Act / Res)</th>
                <th className="py-3.5 px-4">Resolution Rate</th>
                <th className="py-3.5 px-4 text-right">Infra Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#334155]">
              {wards.map((w) => (
                <tr key={w.wardNumber} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                  <td className="py-3.5 px-4 font-mono font-bold text-primary-600 dark:text-primary-400">
                    Ward {w.wardNumber}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="font-bold text-slate-900 dark:text-white block text-sm">{w.name}</span>
                    <span className="text-xs text-slate-400 block">{w.keyFacility}</span>
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-slate-800 dark:text-slate-200">
                    {w.representative}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="font-bold text-slate-800 dark:text-slate-200">{w.population.toLocaleString()}</span>
                    <span className="text-xs text-slate-400 block">({w.households} homes)</span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="inline-flex items-center gap-1.5 font-bold">
                      <span className="text-amber-600 dark:text-amber-400">{w.activeComplaints} active</span>
                      <span className="text-slate-400">/</span>
                      <span className="text-primary-600 dark:text-primary-400">{w.resolvedComplaints} resolved</span>
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-primary-600 h-full rounded-full"
                          style={{ width: `${w.resolutionRate}%` }}
                        />
                      </div>
                      <span className="font-bold font-mono text-xs">{w.resolutionRate}%</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <span className="inline-block px-3 py-1 rounded-lg font-bold font-mono text-xs bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                      {w.infrastructureScore}/100
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Public Infrastructure Assets */}
      <div className="space-y-3">
        <h2 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <Building2 className="w-5 h-5 text-primary-600 dark:text-primary-400" />
          <span>Major Public Infrastructure Assets</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {publicAssets.map((asset) => (
            <Card key={asset.id} className="p-4 hover:border-primary-500 transition shadow-xs flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-primary-50 dark:bg-primary-950/60 text-primary-700 dark:text-primary-300 shrink-0">
                <Building2 className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[10px] font-black uppercase tracking-wider text-primary-600 dark:text-primary-400">
                    {asset.type} • Ward {asset.ward}
                  </span>
                  <Badge variant="success" size="sm">
                    {asset.status}
                  </Badge>
                </div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 truncate">
                  {asset.name}
                </h4>
                <div className="mt-2 text-xs text-slate-500 dark:text-slate-400 flex items-center justify-between">
                  <span>Contact: {asset.contact}</span>
                  <span className="font-mono text-[10px] text-slate-400">
                    {asset.lat.toFixed(4)}, {asset.lng.toFixed(4)}
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
