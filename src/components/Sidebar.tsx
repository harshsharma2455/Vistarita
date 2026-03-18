import { useRef, useState } from 'react';
import {
    MousePointer2,
    Hand,
    Square,
    Circle,
    Triangle,
    Hexagon,
    Diamond,
    Type,
    FileText,
    Table,
    Upload,
    Minus,
    ArrowRight,
    CornerDownRight,
    Spline
} from 'lucide-react';
import { clsx } from 'clsx';

interface SidebarProps {
    onAddNode: (type: string, data?: any) => void;
    toolMode: 'select' | 'hand';
    setToolMode: (mode: 'select' | 'hand') => void;
    edgeType: string;
    setEdgeType: (type: string) => void;
}

function Tooltip({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <div className="relative group/tip">
            {children}
            <div className="absolute left-full ml-3 top-1/2 -translate-y-1/2 px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap opacity-0 group-hover/tip:opacity-100 pointer-events-none transition-opacity duration-200 bg-[var(--text-color)] text-[var(--bg-color)] shadow-lg z-[100]">
                {label}
            </div>
        </div>
    );
}

export function Sidebar({ onAddNode, toolMode, setToolMode, edgeType, setEdgeType }: SidebarProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);

    const handleDragStart = (event: React.DragEvent, nodeType: string, payload?: any) => {
        event.dataTransfer.setData('application/reactflow', nodeType);
        if (payload) {
            event.dataTransfer.setData('application/reactflow-data', JSON.stringify(payload));
        }
        event.dataTransfer.effectAllowed = 'move';
    };

    const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = (e) => {
                onAddNode('image', { src: e.target?.result as string, label: file.name });
            };
            reader.readAsDataURL(file);
        } else if (file.type === 'application/pdf') {
            onAddNode('pdf', { file: file, label: file.name });
        } else if (file.name.endsWith('.csv')) {
            const reader = new FileReader();
            reader.onload = (e) => {
                onAddNode('table', { csvData: e.target?.result as string, label: file.name });
            };
            reader.readAsText(file);
        }
    };

    const submenuItems: Record<string, any[]> = {
        shapes: [
            { id: 'rect', icon: Square, label: 'Rectangle', type: 'shape', data: { shapeType: 'rectangle' } },
            { id: 'circle', icon: Circle, label: 'Circle', type: 'shape', data: { shapeType: 'circle' } },
            { id: 'triangle', icon: Triangle, label: 'Triangle', type: 'shape', data: { shapeType: 'triangle' } },
            { id: 'diamond', icon: Diamond, label: 'Diamond', type: 'shape', data: { shapeType: 'diamond' } },
            { id: 'hexagon', icon: Hexagon, label: 'Hexagon', type: 'shape', data: { shapeType: 'hexagon' } },
        ],
        lines: [
            { id: 'default', icon: Spline, label: 'Bezier', value: 'default' },
            { id: 'straight', icon: Minus, label: 'Straight', value: 'straight' },
            { id: 'step', icon: CornerDownRight, label: 'Step', value: 'step' },
            { id: 'smoothstep', icon: ArrowRight, label: 'Smooth Step', value: 'smoothstep' },
        ],
    };

    const containerStyle = {
        backgroundColor: 'var(--sidebar-bg)',
        borderColor: 'var(--sidebar-border)',
        color: 'var(--sidebar-fg)',
    };

    const buttonBase = "p-2.5 rounded-xl transition-all duration-200 relative";
    const buttonHover = "hover:bg-[var(--sidebar-active-bg)] hover:text-[var(--sidebar-active-fg)]";
    const activeClass = "bg-[var(--sidebar-active-bg)] text-[var(--sidebar-active-fg)] shadow-sm";

    return (
        <div className="fixed left-3 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-2.5 animate-fade-in">

            {/* Tool Toggles */}
            <div
                className="border shadow-lg shadow-black/[0.04] rounded-2xl p-1.5 flex flex-col gap-0.5 transition-colors duration-300"
                style={containerStyle}
            >
                <Tooltip label="Select">
                    <button
                        onClick={() => setToolMode('select')}
                        className={clsx(buttonBase, toolMode === 'select' ? activeClass : buttonHover)}
                    >
                        <MousePointer2 size={18} strokeWidth={1.8} />
                    </button>
                </Tooltip>
                <Tooltip label="Pan">
                    <button
                        onClick={() => setToolMode('hand')}
                        className={clsx(buttonBase, toolMode === 'hand' ? activeClass : buttonHover)}
                    >
                        <Hand size={18} strokeWidth={1.8} />
                    </button>
                </Tooltip>
            </div>

            {/* Main Tools */}
            <div
                className="border shadow-lg shadow-black/[0.04] rounded-2xl p-1.5 flex flex-col gap-0.5 relative transition-colors duration-300"
                style={containerStyle}
            >

                {/* Note */}
                <Tooltip label="Note">
                    <div
                        className={clsx(buttonBase, buttonHover, "cursor-grab active:cursor-grabbing")}
                        draggable
                        onDragStart={(e) => handleDragStart(e, 'note')}
                        onClick={() => onAddNode('note')}
                    >
                        <FileText size={18} strokeWidth={1.8} />
                    </div>
                </Tooltip>

                {/* Text */}
                <Tooltip label="Text">
                    <div
                        className={clsx(buttonBase, buttonHover, "cursor-grab active:cursor-grabbing")}
                        draggable
                        onDragStart={(e) => handleDragStart(e, 'note', { text: 'Text', color: 'transparent', shadow: 'none' })}
                        onClick={() => onAddNode('note', { text: 'Text', color: 'transparent', shadow: 'none' })}
                    >
                        <Type size={18} strokeWidth={1.8} />
                    </div>
                </Tooltip>

                {/* Separator */}
                <div className="h-px bg-[var(--sidebar-border)] mx-2 my-0.5 opacity-40" />

                {/* Shapes */}
                <div
                    className="relative"
                    onMouseEnter={() => setActiveSubmenu('shapes')}
                    onMouseLeave={() => setActiveSubmenu(null)}
                >
                    <Tooltip label="Shapes">
                        <button className={clsx(buttonBase, buttonHover, "w-full")}>
                            <Square size={18} strokeWidth={1.8} />
                        </button>
                    </Tooltip>

                    {activeSubmenu === 'shapes' && (
                        <div
                            className="absolute left-full top-0 ml-2.5 border shadow-xl shadow-black/[0.08] rounded-2xl p-2 grid grid-cols-2 gap-1 min-w-[90px] animate-scale-in"
                            style={containerStyle}
                        >
                            {submenuItems.shapes.map((item) => (
                                <Tooltip key={item.id} label={item.label}>
                                    <div
                                        className={clsx(buttonBase, buttonHover, "cursor-grab active:cursor-grabbing flex justify-center")}
                                        draggable
                                        onDragStart={(e) => handleDragStart(e, item.type, item.data)}
                                        onClick={() => onAddNode(item.type, item.data)}
                                    >
                                        <item.icon size={16} strokeWidth={1.8} />
                                    </div>
                                </Tooltip>
                            ))}
                        </div>
                    )}
                </div>

                {/* Lines */}
                <div
                    className="relative"
                    onMouseEnter={() => setActiveSubmenu('lines')}
                    onMouseLeave={() => setActiveSubmenu(null)}
                >
                    <Tooltip label="Connections">
                        <button
                            className={clsx(
                                buttonBase, buttonHover, "w-full",
                                edgeType !== 'default' && activeClass
                            )}
                        >
                            <ArrowRight size={18} strokeWidth={1.8} />
                        </button>
                    </Tooltip>

                    {activeSubmenu === 'lines' && (
                        <div
                            className="absolute left-full top-0 ml-2.5 border shadow-xl shadow-black/[0.08] rounded-2xl p-1.5 flex flex-col gap-0.5 min-w-[130px] animate-scale-in"
                            style={containerStyle}
                        >
                            {submenuItems.lines.map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => setEdgeType(item.value)}
                                    className={clsx(
                                        "px-3 py-2 text-xs font-medium text-left rounded-lg flex items-center gap-2.5 transition-all duration-200",
                                        buttonHover,
                                        edgeType === item.value && activeClass
                                    )}
                                >
                                    <item.icon size={14} strokeWidth={1.8} />
                                    {item.label}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Table */}
                <Tooltip label="Table">
                    <div
                        className={clsx(buttonBase, buttonHover, "cursor-grab active:cursor-grabbing")}
                        draggable
                        onDragStart={(e) => handleDragStart(e, 'table')}
                        onClick={() => onAddNode('table')}
                    >
                        <Table size={18} strokeWidth={1.8} />
                    </div>
                </Tooltip>

                {/* Separator */}
                <div className="h-px bg-[var(--sidebar-border)] mx-2 my-0.5 opacity-40" />

                {/* Import */}
                <Tooltip label="Import">
                    <div
                        className={clsx(buttonBase, buttonHover, "cursor-pointer")}
                        onClick={() => fileInputRef.current?.click()}
                    >
                        <Upload size={18} strokeWidth={1.8} />
                    </div>
                </Tooltip>
                <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    onChange={handleFileUpload}
                    accept="image/*,.pdf,.csv"
                />

            </div>
        </div>
    );
}
