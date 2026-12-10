import { useRef, useState } from 'react';
import { ImageUp, RotateCcw, Loader2 } from 'lucide-react';
import { useImages } from '../context/ImageContext';
import { IMAGE_ACCEPT } from '../utils/imageHandler';
import { useToast } from './Toast';

/**
 * Upload / replace / reset control for an image reference stored in state.
 * `value` is the stored key (or null); `onChange(key|null)` updates state.
 * `keepOld` leaves the previous image in storage (for drafts that may be cancelled).
 */
export default function ImageUpload({ value, onChange, preview, label = 'Image', maxDimension, hint, compact = false, keepOld = false }) {
  const inputRef = useRef(null);
  const { saveImage, deleteImage, resolve } = useImages();
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  const [drag, setDrag] = useState(false);
  const current = resolve(value);

  async function handleFile(file) {
    if (!file) return;
    setBusy(true);
    try {
      const key = await saveImage(file, maxDimension ? { maxDimension } : undefined);
      const old = value;
      onChange(key);
      if (old && !keepOld) deleteImage(old);
      toast(`${label} ${old ? 'replaced' : 'uploaded'}.`);
    } catch (err) {
      toast(err.message || 'Upload failed.', 'error');
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  }

  function reset() {
    const old = value;
    onChange(null);
    if (old && !keepOld) deleteImage(old);
    toast(`${label} reset to default.`, 'info');
  }

  return (
    <div
      className={`flex items-center gap-3 rounded-xl border-2 border-dashed p-3 transition ${drag ? 'border-navy-600 bg-ice' : 'border-slate-200 bg-slate-50/60'}`}
      onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
      onDragLeave={() => setDrag(false)}
      onDrop={(e) => { e.preventDefault(); setDrag(false); handleFile(e.dataTransfer.files?.[0]); }}
    >
      <div className={`flex shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-white ${compact ? 'h-14 w-14' : 'h-20 w-20'}`}>
        {current ? <img src={current} alt="" className="max-h-full max-w-full object-contain" /> : preview}
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-sm font-semibold text-slate-700">{label}</div>
        <div className="truncate text-xs text-slate-500">{current ? 'Custom image' : hint || 'Default · drag & drop or upload'}</div>
        <div className="mt-2 flex flex-wrap gap-2">
          <button type="button" className="btn-outline !px-2.5 !py-1 text-xs" onClick={() => inputRef.current?.click()} disabled={busy}>
            {busy ? <Loader2 size={14} className="animate-spin" /> : <ImageUp size={14} />} {current ? 'Replace' : 'Upload'}
          </button>
          {current && (
            <button type="button" className="btn-ghost !px-2.5 !py-1 text-xs" onClick={reset}>
              <RotateCcw size={14} /> Reset
            </button>
          )}
        </div>
      </div>
      <input ref={inputRef} type="file" accept={IMAGE_ACCEPT} className="hidden" onChange={(e) => handleFile(e.target.files?.[0])} />
    </div>
  );
}
