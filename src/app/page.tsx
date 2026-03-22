'use client';
import { useState } from 'react';
import { generateRaciMatrix } from '@/lib/api';

export default function Home() {
  const [form, setForm] = useState({ projectPhases: '', teamMembers: '', roles: '', decisionTypes: '' });
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try { const result = await generateRaciMatrix(form); setOutput(result); }
    catch (err: unknown) { setError(err instanceof Error ? err.message : 'Error'); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">RACI Matrix Generator</h1>
          <p className="text-slate-400 text-lg">Generate accountability matrices with R/A/C/I assignments</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-6 backdrop-blur-sm">
            <h2 className="text-xl font-semibold mb-5 text-slate-200">Project Details</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Project Phases/Deliverables</label><textarea required rows={3} className="w-full bg-slate-800/70 border border-slate-600 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500 resize-none" placeholder="e.g. Planning, Design, Development, Testing, Deployment, Support" value={form.projectPhases} onChange={(e) => setForm({ ...form, projectPhases: e.target.value })} /></div>
              <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Team Members</label><textarea required rows={2} className="w-full bg-slate-800/70 border border-slate-600 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500 resize-none" placeholder="e.g. Sarah (PM), John (Dev), Lisa (QA), Tom (Design)" value={form.teamMembers} onChange={(e) => setForm({ ...form, teamMembers: e.target.value })} /></div>
              <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Roles</label><input required className="w-full bg-slate-800/70 border border-slate-600 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500" placeholder="e.g. Project Manager, Developer, Designer, QA, Sponsor" value={form.roles} onChange={(e) => setForm({ ...form, roles: e.target.value })} /></div>
              <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Decision Types</label><input type="text" className="w-full bg-slate-800/70 border border-slate-600 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500" placeholder="e.g. Budget, Scope, Technical, Timeline" value={form.decisionTypes} onChange={(e) => setForm({ ...form, decisionTypes: e.target.value })} /></div>
              <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all duration-200 mt-2">{loading ? 'Generating...' : 'Generate RACI Matrix'}</button>
              {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
            </form>
          </div>
          <div className="bg-slate-900/40 border border-slate-700/40 rounded-2xl p-6 backdrop-blur-sm">
            <h2 className="text-xl font-semibold mb-5 text-slate-200">Generated RACI Matrix</h2>
            {output ? (<div className="prose prose-invert prose-sm max-w-none text-slate-300"><div dangerouslySetInnerHTML={{ __html: output.replace(/\n/g, '<br/>') }} /></div>) : (<p className="text-slate-500 italic">Your matrix will appear here...</p>)}
          </div>
        </div>
      </div>
    </div>
  );
}
