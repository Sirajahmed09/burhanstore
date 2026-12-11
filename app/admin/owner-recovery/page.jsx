'use client';

import { useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { ShieldAlert, KeyRound, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function TemporaryOwnerRecoveryPage() {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');
    if (password.length < 16 || password.length > 128) {
      setError('Password 16 se 128 characters ka hona chahiye.');
      return;
    }
    if (password !== confirm) {
      setError('Dono passwords match nahi karte.');
      return;
    }
    if (!window.confirm('Primary Store Owner ka password reset karna hai? Is se owner ke existing sessions logout ho jayenge.')) return;
    setBusy(true);
    try {
      const token = localStorage.getItem('admin_token');
      const response = await fetch('/api/admin/auth/manager-owner-reset', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify({ password })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Password reset failed');
      setMessage('Owner password reset ho gaya. Ab Vercel mein TEMP_MANAGER_OWNER_RESET_ENABLED ko disable/remove karein. Phir owner login test karein.');
      setPassword('');
      setConfirm('');
    } catch (err) {
      setError(err.message || 'Request failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <AdminLayout>
      <div className="max-w-xl mx-auto space-y-5">
        <div>
          <div className="flex items-center gap-2 text-amber-700">
            <ShieldAlert className="w-6 h-6" />
            <span className="text-xs font-bold uppercase tracking-wide">Temporary recovery tool</span>
          </div>
          <h1 className="mt-2 text-2xl font-bold text-gray-900">Owner Password Reset</h1>
          <p className="mt-1 text-sm text-gray-600">Existing primary owner account ka password replace hoga. Manager account aur store data change nahi honge.</p>
        </div>

        <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
          <strong>Important:</strong> Ye temporary recovery control hai. Reset ke foran baad Vercel environment variable disable/remove karna zaroori hai. Owner ke purane sessions revoke ho jayenge.
        </div>

        {error && <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 flex gap-2"><AlertTriangle className="w-4 h-4 shrink-0"/>{error}</div>}
        {message && <div role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800 flex gap-2"><CheckCircle2 className="w-4 h-4 shrink-0"/>{message}</div>}

        <form onSubmit={submit} className="rounded-2xl border border-gray-200 bg-white p-5 space-y-4">
          <div>
            <label htmlFor="new-owner-password" className="block text-sm font-semibold text-gray-800 mb-1">New owner password</label>
            <input id="new-owner-password" type="password" autoComplete="new-password" required minLength={16} maxLength={128} value={password} onChange={e => setPassword(e.target.value)} className="w-full rounded-lg border border-gray-300 px-3 py-3 text-sm" placeholder="Use a new unique password" />
            <p className="mt-1 text-xs text-gray-500">Minimum 16 characters. Chat mein share na karein.</p>
          </div>
          <div>
            <label htmlFor="confirm-owner-password" className="block text-sm font-semibold text-gray-800 mb-1">Confirm new password</label>
            <input id="confirm-owner-password" type="password" autoComplete="new-password" required minLength={16} maxLength={128} value={confirm} onChange={e => setConfirm(e.target.value)} className="w-full rounded-lg border border-gray-300 px-3 py-3 text-sm" placeholder="Re-enter new password" />
          </div>
          <button type="submit" disabled={busy || password.length < 16 || password !== confirm} className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-gray-900 px-4 py-3 text-sm font-semibold text-white disabled:opacity-50">
            <KeyRound className="w-4 h-4"/>{busy ? 'Resetting…' : 'Reset Owner Password'}
          </button>
        </form>
      </div>
    </AdminLayout>
  );
}
