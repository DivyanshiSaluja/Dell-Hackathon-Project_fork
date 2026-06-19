import React, { useState } from 'react';
import { CheckCircleIcon, AlertCircle } from '../../components/common/CustomIcons';

interface Registration {
  id: string;
  name: string;
  college: string;
  status: 'approved' | 'pending' | 'rejected';
  duplicateRisk: 'low' | 'medium' | 'high';
  faceValidation: 'passed' | 'failed' | 'skipped';
}

export const HackathonRegistrations: React.FC = () => {
  const [registrations] = useState<Registration[]>([
    {
      id: '1',
      name: 'John Doe',
      college: 'MIT',
      status: 'approved',
      duplicateRisk: 'low',
      faceValidation: 'passed'
    },
    {
      id: '2',
      name: 'Jane Smith',
      college: 'Stanford',
      status: 'pending',
      duplicateRisk: 'high',
      faceValidation: 'passed'
    },
    {
      id: '3',
      name: 'Alex Johnson',
      college: 'Berkeley',
      status: 'approved',
      duplicateRisk: 'medium',
      faceValidation: 'passed'
    },
  ]);

  const [selectedRegistration, setSelectedRegistration] = useState<Registration | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-emerald-950/30 text-emerald-400';
      case 'pending':
        return 'bg-yellow-950/30 text-yellow-400';
      case 'rejected':
        return 'bg-rose-950/30 text-rose-400';
      default:
        return '';
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low':
        return 'text-emerald-400';
      case 'medium':
        return 'text-yellow-400';
      case 'high':
        return 'text-rose-400';
      default:
        return '';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white">Registrations</h2>
        <p className="text-neutral-400 mt-1">Manage participant registrations and verify duplicates</p>
      </div>

      {/* Table */}
      <div className="bg-neutral-800 border border-neutral-700 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-700 bg-neutral-900">
                <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-400">Name</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-400">College</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-400">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-400">Duplicate Risk</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-400">Face Validation</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-400">Actions</th>
              </tr>
            </thead>
            <tbody>
              {registrations.map((reg) => (
                <tr key={reg.id} className="border-b border-neutral-700 hover:bg-neutral-700/50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-semibold text-white">{reg.name}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-neutral-400">{reg.college}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${getStatusColor(reg.status)}`}>
                      {reg.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`font-semibold capitalize ${getRiskColor(reg.duplicateRisk)}`}>
                      {reg.duplicateRisk}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`capitalize ${reg.faceValidation === 'passed' ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {reg.faceValidation}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => setSelectedRegistration(reg)}
                      className="text-violet-400 hover:text-violet-300 text-sm font-semibold transition-colors"
                    >
                      View Analysis
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Analysis Modal */}
      {selectedRegistration && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="bg-neutral-800 border border-neutral-700 rounded-2xl max-w-md w-full p-8">
            <h3 className="text-xl font-bold text-white mb-6">Duplicate Analysis - {selectedRegistration.name}</h3>
            
            <div className="space-y-4 mb-6">
              <div>
                <p className="text-sm text-neutral-400 mb-2">Resume Similarity</p>
                <div className="flex items-center justify-between">
                  <div className="h-2 flex-1 bg-neutral-700 rounded-full overflow-hidden mr-3">
                    <div className="h-full w-3/4 bg-rose-500" />
                  </div>
                  <span className="text-sm font-semibold text-rose-400">75%</span>
                </div>
              </div>

              <div>
                <p className="text-sm text-neutral-400 mb-2">GitHub Similarity</p>
                <div className="flex items-center justify-between">
                  <div className="h-2 flex-1 bg-neutral-700 rounded-full overflow-hidden mr-3">
                    <div className="h-full w-1/2 bg-yellow-500" />
                  </div>
                  <span className="text-sm font-semibold text-yellow-400">50%</span>
                </div>
              </div>

              <div>
                <p className="text-sm text-neutral-400 mb-2">Skills Similarity</p>
                <div className="flex items-center justify-between">
                  <div className="h-2 flex-1 bg-neutral-700 rounded-full overflow-hidden mr-3">
                    <div className="h-full w-1/4 bg-emerald-500" />
                  </div>
                  <span className="text-sm font-semibold text-emerald-400">25%</span>
                </div>
              </div>
            </div>

            <div className="bg-neutral-700/50 border border-neutral-600 rounded-lg p-4 mb-6">
              <p className="text-sm text-neutral-300">
                This participant shows moderate duplicate risk. Resume and GitHub profiles have some similarities with another registration.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setSelectedRegistration(null)}
                className="flex-1 px-4 py-2 border border-neutral-600 text-neutral-300 rounded-lg hover:bg-neutral-700 transition-colors"
              >
                Close
              </button>
              <button className="flex-1 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors">
                Approve
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
