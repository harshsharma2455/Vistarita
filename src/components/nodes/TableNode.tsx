import { memo } from 'react';
import { Position, NodeProps, Node, NodeResizeControl } from '@xyflow/react';
import { SmartHandle } from '../SmartHandle';

type TableNodeData = {
    headers: string[];
    rows: string[][];
    label?: string;
};

type TableNode = Node<TableNodeData, 'table'>;

export const TableNode = memo(({ id, data, selected }: NodeProps<TableNode>) => {
    return (
        <div
            className="relative group w-full h-full rounded-xl overflow-hidden shadow-md shadow-black/[0.06] border flex flex-col"
            style={{
                minWidth: '300px',
                minHeight: '200px',
                backgroundColor: 'var(--node-note-bg, #fff)',
                borderColor: 'var(--node-border, #e5e5e5)',
            }}
        >
            <NodeResizeControl
                variant={"line" as any}
                minWidth={300}
                minHeight={200}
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

            {/* Header / Label */}
            <div
                className="border-b px-3.5 py-2.5 flex justify-between items-center"
                style={{
                    borderColor: 'var(--node-border, #e5e5e5)',
                    color: 'var(--node-text, #6b7280)',
                }}
            >
                <span className="text-xs font-semibold uppercase tracking-wider opacity-60">{data.label || 'Table Data'}</span>
                <span
                    className="text-[10px] px-2 py-0.5 rounded-full font-medium opacity-50"
                    style={{ backgroundColor: 'var(--sidebar-active-bg, #f3f4f6)' }}
                >
                    {data.rows?.length || 0} rows
                </span>
            </div>

            {/* Table Content */}
            <div className="flex-1 overflow-auto">
                <table className="w-full text-sm text-left" style={{ color: 'var(--node-text, #4b5563)' }}>
                    <thead className="text-[11px] uppercase sticky top-0 z-0" style={{ backgroundColor: 'var(--sidebar-active-bg, #f9fafb)' }}>
                        <tr>
                            {data.headers?.map((header, i) => (
                                <th
                                    key={i}
                                    className="px-3.5 py-2 border-b whitespace-nowrap font-semibold tracking-wider"
                                    style={{ borderColor: 'var(--node-border, #e5e5e5)' }}
                                >
                                    {header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {data.rows?.map((row, i) => (
                            <tr key={i} className="transition-colors duration-100 hover:brightness-95">
                                {row.map((cell, j) => (
                                    <td
                                        key={j}
                                        className="px-3.5 py-2 border-b whitespace-nowrap"
                                        style={{ borderColor: 'var(--node-border, #f3f4f6)' }}
                                    >
                                        {cell}
                                    </td>
                                ))}
                            </tr>
                        ))}
                        {(!data.rows || data.rows.length === 0) && (
                            <tr>
                                <td colSpan={data.headers?.length || 1} className="px-4 py-8 text-center italic opacity-30">
                                    No data
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <SmartHandle nodeId={id} position={Position.Top} isVisible={selected} />
            <SmartHandle nodeId={id} position={Position.Bottom} isVisible={selected} />
            <SmartHandle nodeId={id} position={Position.Left} isVisible={selected} />
            <SmartHandle nodeId={id} position={Position.Right} isVisible={selected} />
        </div>
    );
});
