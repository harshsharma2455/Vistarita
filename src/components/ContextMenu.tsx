import { memo } from 'react';
import { Copy, Clipboard, CopyPlus, Trash2 } from 'lucide-react';

type ContextMenuProps = {
    x: number;
    y: number;
    onCopy: () => void;
    onPaste: () => void;
    onDuplicate: () => void;
    onDelete: () => void;
    onClose: () => void;
    hasSelection: boolean;
};

export const ContextMenu = memo(({ x, y, onCopy, onPaste, onDuplicate, onDelete, onClose, hasSelection }: ContextMenuProps) => {
    const itemClass = "w-full px-3 py-2 text-left text-[13px] flex items-center gap-2.5 rounded-lg transition-colors duration-150 disabled:opacity-30 disabled:cursor-not-allowed";
    const itemHover = "hover:bg-[var(--sidebar-active-bg)] hover:text-[var(--sidebar-active-fg)]";
    const shortcutClass = "ml-auto text-[11px] opacity-40 font-mono";

    return (
        <div
            className="absolute z-50 border shadow-xl shadow-black/[0.08] rounded-xl overflow-hidden min-w-[180px] p-1 animate-scale-in"
            style={{
                top: y,
                left: x,
                backgroundColor: 'var(--sidebar-bg)',
                borderColor: 'var(--sidebar-border)',
                color: 'var(--sidebar-fg)',
            }}
            onClick={(e) => {
                e.stopPropagation();
                onClose();
            }}
        >
            <button
                onClick={(e) => { e.stopPropagation(); onCopy(); }}
                disabled={!hasSelection}
                className={`${itemClass} ${itemHover}`}
            >
                <Copy size={14} strokeWidth={1.8} />
                <span>Copy</span>
                <span className={shortcutClass}>Ctrl+C</span>
            </button>
            <button
                onClick={(e) => { e.stopPropagation(); onPaste(); }}
                className={`${itemClass} ${itemHover}`}
            >
                <Clipboard size={14} strokeWidth={1.8} />
                <span>Paste</span>
                <span className={shortcutClass}>Ctrl+V</span>
            </button>
            <button
                onClick={(e) => { e.stopPropagation(); onDuplicate(); }}
                disabled={!hasSelection}
                className={`${itemClass} ${itemHover}`}
            >
                <CopyPlus size={14} strokeWidth={1.8} />
                <span>Duplicate</span>
                <span className={shortcutClass}>Ctrl+D</span>
            </button>
            <div className="h-px bg-[var(--sidebar-border)] mx-1 my-0.5 opacity-40" />
            <button
                onClick={(e) => { e.stopPropagation(); onDelete(); }}
                disabled={!hasSelection}
                className={`${itemClass} text-red-500 hover:bg-red-500/10 hover:text-red-500`}
            >
                <Trash2 size={14} strokeWidth={1.8} />
                <span>Delete</span>
                <span className={`${shortcutClass} text-red-400`}>Del</span>
            </button>
        </div>
    );
});
