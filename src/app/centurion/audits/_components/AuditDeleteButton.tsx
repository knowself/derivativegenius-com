'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

/**
 * Two-step confirm delete for one audit, matching the prospect Danger
 * zone pattern. Rendered only for centurion_admin (the API enforces
 * `delete_audits` regardless of what the UI shows).
 */
export default function AuditDeleteButton({ id, label }: { id: string; label: string }) {
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const router = useRouter();

  async function handleDelete() {
    if (!confirming) { setConfirming(true); return; }
    setDeleting(true);
    try {
      const response = await fetch(`/api/centurion/audits/${id}`, { method: 'DELETE' });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.error || 'Unable to delete audit');
      toast.success('Audit deleted');
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to delete audit');
      setDeleting(false);
      setConfirming(false);
    }
  }

  if (!confirming) {
    return <button onClick={() => void handleDelete()} className="px-2 py-1 rounded border border-red-900 text-red-300 hover:bg-red-950 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500">delete</button>;
  }
  return <span className="inline-flex flex-wrap items-center gap-2">
    <span className="text-xs text-red-300">Permanently delete this {label}? This cannot be undone.</span>
    <button disabled={deleting} onClick={() => void handleDelete()} className="px-2 py-1 rounded bg-red-700 text-white text-xs font-bold disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500">{deleting ? 'Deleting…' : 'Yes, delete'}</button>
    <button disabled={deleting} onClick={() => setConfirming(false)} className="px-2 py-1 rounded border border-slate-700 text-slate-300 text-xs disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400">Cancel</button>
  </span>;
}
