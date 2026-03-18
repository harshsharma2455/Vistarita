import { memo } from 'react';
import { Position, NodeProps, Node, NodeResizeControl } from '@xyflow/react';
import { SmartHandle } from '../SmartHandle';

type ImageNodeData = {
    src: string;
    label?: string;
};

type ImageNode = Node<ImageNodeData, 'image'>;

export const ImageNode = memo(({ id, data, selected }: NodeProps<ImageNode>) => {
    return (
        <div
            className="relative group"
            style={{ minWidth: '100px', minHeight: '100px', width: '100%', height: '100%' }}
        >
            <NodeResizeControl
                variant={"line" as any}
                minWidth={100}
                minHeight={100}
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

            {/* Image */}
            <div className="w-full h-full rounded-xl overflow-hidden shadow-md shadow-black/[0.06]">
                <img
                    src={data.src}
                    alt={data.label || 'Node Image'}
                    className="w-full h-full object-cover block"
                    draggable={false}
                />
            </div>

            {/* Label */}
            {data.label && (
                <div className="absolute bottom-0 left-0 right-0 px-3 py-2 bg-gradient-to-t from-black/40 to-transparent rounded-b-xl">
                    <span className="text-[11px] font-medium text-white/80 truncate block">{data.label}</span>
                </div>
            )}

            <SmartHandle nodeId={id} position={Position.Top} isVisible={selected} />
            <SmartHandle nodeId={id} position={Position.Bottom} isVisible={selected} />
            <SmartHandle nodeId={id} position={Position.Left} isVisible={selected} />
            <SmartHandle nodeId={id} position={Position.Right} isVisible={selected} />
        </div>
    );
});
