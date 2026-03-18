import { memo, useState } from 'react';
import { Position, NodeProps, Node, NodeResizeControl } from '@xyflow/react';
import { FileText } from 'lucide-react';
import { SmartHandle } from '../SmartHandle';

type PDFNodeData = {
    file?: File;
    url?: string;
    label?: string;
};

type PDFNode = Node<PDFNodeData, 'pdf'>;

export const PDFNode = memo(({ id, data, selected }: NodeProps<PDFNode>) => {
    const [url] = useState(() => {
        let src = '';
        if (data.file) {
            src = URL.createObjectURL(data.file);
        } else {
            src = data.url || '';
        }
        return src ? `${src}#toolbar=0&navpanes=0&scrollbar=0` : '';
    });

    return (
        <div
            className="relative group w-full h-full"
            style={{ minWidth: '200px', minHeight: '300px' }}
        >
            <NodeResizeControl
                variant={"line" as any}
                minWidth={200}
                minHeight={300}
                className="!opacity-0"
            />

            {selected && (
                <>
                    <NodeResizeControl variant={"handle" as any} className="!w-2.5 !h-2.5 !rounded-full !absolute cursor-nwse-resize" style={{ position: 'absolute', top: -5, left: -5, backgroundColor: 'var(--primary-color)', border: '2px solid var(--bg-color)' }} />
                    <NodeResizeControl variant={"handle" as any} className="!w-2.5 !h-2.5 !rounded-full !absolute cursor-nesw-resize" style={{ position: 'absolute', top: -5, right: -5, backgroundColor: 'var(--primary-color)', border: '2px solid var(--bg-color)' }} />
                    <NodeResizeControl variant={"handle" as any} className="!w-2.5 !h-2.5 !rounded-full !absolute cursor-nesw-resize" style={{ position: 'absolute', bottom: -5, left: -5, backgroundColor: 'var(--primary-color)', border: '2px solid var(--bg-color)' }} />
                    <NodeResizeControl variant={"handle" as any} className="!w-2.5 !h-2.5 !rounded-full !absolute cursor-nwse-resize" style={{ position: 'absolute', bottom: -5, right: -5, backgroundColor: 'var(--primary-color)', border: '2px solid var(--bg-color)' }} />
                </>
            )}

            {/* Selection Ring */}
            <div
                className={`absolute inset-0 rounded-xl pointer-events-none z-10 transition-all duration-200 ${
                    selected ? 'ring-2 ring-[var(--primary-color)] ring-offset-1' : ''
                }`}
                style={{ '--tw-ring-offset-color': 'var(--bg-color)' } as React.CSSProperties}
            />

            {/* Content */}
            <div
                className="w-full h-full rounded-xl overflow-hidden shadow-md shadow-black/[0.06] border"
                style={{ borderColor: 'var(--node-border, #e5e5e5)' }}
            >
                {url ? (
                    <embed
                        src={url}
                        type="application/pdf"
                        className="w-full h-full block"
                        style={{ minHeight: '100%' }}
                    />
                ) : (
                    <div
                        className="flex flex-col items-center justify-center h-full gap-3"
                        style={{ backgroundColor: 'var(--node-note-bg, #f9fafb)', color: 'var(--node-text, #9ca3af)' }}
                    >
                        <FileText size={32} strokeWidth={1.2} className="opacity-30" />
                        <span className="text-sm opacity-50">No PDF Loaded</span>
                    </div>
                )}
            </div>

            <SmartHandle nodeId={id} position={Position.Top} isVisible={selected} />
            <SmartHandle nodeId={id} position={Position.Bottom} isVisible={selected} />
            <SmartHandle nodeId={id} position={Position.Left} isVisible={selected} />
            <SmartHandle nodeId={id} position={Position.Right} isVisible={selected} />
        </div>
    );
});
