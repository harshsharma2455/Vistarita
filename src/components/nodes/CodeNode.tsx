import { Handle, Position, NodeProps, Node } from '@xyflow/react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

type CodeNode = Node<{
    code?: string;
    language?: string;
    filename?: string;
}, 'code'>;

export function CodeNode({ data }: NodeProps<CodeNode>) {
    return (
        <div className="min-w-[300px] rounded-xl overflow-hidden shadow-lg shadow-black/[0.1] border border-white/[0.06]">
            <Handle type="target" position={Position.Top} className="!w-2.5 !h-2.5 !border-2 !border-gray-700 !bg-gray-500" />

            {/* Mac-style Header */}
            <div className="h-9 bg-[#1e1e1e] border-b border-white/[0.06] flex items-center px-3.5 gap-2">
                <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                </div>
                <span className="ml-2 text-[11px] text-white/30 font-mono tracking-wide">{data.filename || 'snippet.ts'}</span>
            </div>

            <div className="text-xs">
                <SyntaxHighlighter
                    language={data.language || 'typescript'}
                    style={vscDarkPlus}
                    customStyle={{
                        margin: 0,
                        borderRadius: 0,
                        background: '#1e1e1e',
                        padding: '16px',
                        fontSize: '12px',
                        lineHeight: '1.6',
                    }}
                >
                    {String(data.code || '// No code provided')}
                </SyntaxHighlighter>
            </div>

            <Handle type="source" position={Position.Bottom} className="!w-2.5 !h-2.5 !border-2 !border-gray-700 !bg-gray-500" />
        </div>
    );
}
