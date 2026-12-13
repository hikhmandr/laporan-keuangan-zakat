import React, { useState, useEffect } from 'react';
import { AuditLog } from '../types';
import { fetchAuditLogs } from '../services/api';
import { History, Shield, Search, UserCheck } from 'lucide-react';

export const AuditTrailView: React.FC = () => {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = async () => {
    setIsLoading(true);
    try {
      const data = await fetchAuditLogs();
      setLogs(data);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredLogs = logs.filter(l => 
    l.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    l.aksi.toLowerCase().includes(searchTerm.toLowerCase()) ||
    l.detail.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Audit Trail System & Telemetry Akses</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Pencatatan rekam jejak aktivitas, pengguna, IP address, dan timestamp setiap transaksi</p>
        </div>

        <div className="relative max-w-xs">
          <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            placeholder="Cari log pengguna / aksi..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-1.5 text-xs font-medium dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
        {isLoading ? (
          <div className="py-12 text-center text-xs text-slate-400">Memuat log audit...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-300 uppercase tracking-wider font-semibold">
                <tr>
                  <th className="px-3 py-2.5">Waktu & Timestamp</th>
                  <th className="px-3 py-2.5">Pengguna & Role</th>
                  <th className="px-3 py-2.5">Aksi / Entitas</th>
                  <th className="px-3 py-2.5">Rincian Perubahan Data</th>
                  <th className="px-3 py-2.5 text-right">IP Address</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                {filteredLogs.map(log => (
                  <tr key={log.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                    <td className="px-3 py-2.5 whitespace-nowrap font-mono text-[11px] text-slate-500">{log.timestamp}</td>
                    <td className="px-3 py-2.5 font-bold text-slate-900 dark:text-white">
                      <div className="flex items-center space-x-1.5">
                        <UserCheck className="h-3.5 w-3.5 text-emerald-600" />
                        <span>{log.username}</span>
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-600 dark:bg-slate-800 dark:text-slate-300">{log.role}</span>
                      </div>
                    </td>
                    <td className="px-3 py-2.5 font-bold text-emerald-600 dark:text-emerald-400">
                      {log.aksi}
                    </td>
                    <td className="px-3 py-2.5 max-w-md truncate">{log.detail}</td>
                    <td className="px-3 py-2.5 text-right font-mono text-slate-400">{log.ipAddress}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
