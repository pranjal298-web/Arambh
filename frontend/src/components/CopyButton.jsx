import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { copyText } from '../utils/clipboard';
import { useToast } from '../context/ToastContext';
import { classNames } from '../utils/format';

export default function CopyButton({ text, label = 'Copy', copiedLabel = 'Copied', className = '', variant = 'secondary' }) {
  const [copied, setCopied] = useState(false);
  const { addToast } = useToast();

  const onCopy = async () => {
    try {
      await copyText(text);
      setCopied(true);
      addToast({ type: 'success', title: copiedLabel, message: 'Copied to your clipboard.' });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      addToast({ type: 'error', title: 'Copy failed', message: 'Select the text and copy it manually.' });
    }
  };

  return (
    <button
      type="button"
      onClick={onCopy}
      className={classNames(variant === 'ghost' ? 'btn-ghost btn-sm' : 'btn-secondary btn-sm', className)}
      aria-label={`${label} to clipboard`}
    >
      {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
      {copied ? copiedLabel : label}
    </button>
  );
}
