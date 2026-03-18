import { useState, useRef, useEffect } from 'react';
import {
    Position,
    NodeProps,
    Node,
    NodeToolbar,
    NodeResizeControl,
    useViewport,
    useReactFlow
} from '@xyflow/react';
import {
    Settings,
    Bold,
    Italic,
    AlignLeft,
    AlignCenter,
    AlignRight,
    Palette,
    ChevronDown
} from 'lucide-react';
import { SmartHandle } from '../SmartHandle';

type NoteNodeData = {
    text?: string;
    color?: string;
    shadow?: string;
    bold?: boolean;
    italic?: boolean;
    align?: 'left' | 'center' | 'right';
    fontSize?: number;
    fontFamily?: 'sans' | 'serif' | 'mono';
};

type NoteNode = Node<NoteNodeData, 'note'>;

const PASTEL_COLORS = [
    '#FFFDF5', // Default Cream
    '#FFDEE9', // Pastel Pink
    '#B5FFFC', // Pastel Blue
    '#E0C3FC', // Pastel Purple
    '#D4FFEA', // Pastel Green
    '#FFF4BD', // Pastel Yellow
];

const FONT_FAMILIES = {
    sans: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    serif: 'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',
    mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
};

const SHADOW_OPTIONS = [
    'none',
    '0 1px 3px rgba(0, 0, 0, 0.06), 0 1px 2px rgba(0, 0, 0, 0.04)',
    '0 4px 12px rgba(0, 0, 0, 0.06)',
    '0 8px 24px rgba(0, 0, 0, 0.08)',
    '0 16px 40px rgba(0, 0, 0, 0.06)',
];

export function NoteNode({ id, data, selected }: NodeProps<NoteNode>) {
    const { zoom } = useViewport();
    const { updateNodeData } = useReactFlow();
    const [isEditing, setIsEditing] = useState(false);
    const [showSettings, setShowSettings] = useState(false);
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const scale = Math.min(2.5, Math.max(1, 1 / zoom));

    const [showColorMenu, setShowColorMenu] = useState(false);
    const [text, setText] = useState(data.text || '');
    const [color, setColor] = useState(data.color || PASTEL_COLORS[0]);
    const [shadow, setShadow] = useState(data.shadow || SHADOW_OPTIONS[4]);
    const [isBold, setIsBold] = useState(data.bold || false);
    const [isItalic, setIsItalic] = useState(data.italic || false);
    const [textAlign, setTextAlign] = useState(data.align || 'left');
    const [fontSize, setFontSize] = useState<number>(data.fontSize || 16);
    const [fontFamily, setFontFamily] = useState<NoteNodeData['fontFamily']>(data.fontFamily || 'sans');

    useEffect(() => {
        setText(data.text || '');
        setColor(data.color || PASTEL_COLORS[0]);
        setShadow(data.shadow || SHADOW_OPTIONS[4]);
        setIsBold(data.bold || false);
        setIsItalic(data.italic || false);
        setTextAlign(data.align || 'left');
        setFontSize(data.fontSize || 16);
        setFontFamily(data.fontFamily || 'sans');
    }, [data]);

    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
        }
    }, [text, isEditing]);

    const handleStyleChange = (key: string, value: any) => {
        if (key === 'color') setColor(value);
        if (key === 'shadow') setShadow(value);
        if (key === 'bold') setIsBold(value);
        if (key === 'italic') setIsItalic(value);
        if (key === 'align') setTextAlign(value);
        if (key === 'fontSize') setFontSize(value);
        if (key === 'fontFamily') setFontFamily(value);
        updateNodeData(id, { [key]: value });
    };

    const toolbarBtnClass = "p-1.5 rounded-lg transition-colors duration-150";
    const toolbarBtnActive = "bg-[var(--sidebar-active-bg)] text-[var(--sidebar-active-fg)]";
    const toolbarBtnHover = "hover:bg-[var(--sidebar-active-bg)]/50";

    return (
        <>
            {/* Resize Controls */}
            <NodeResizeControl variant={"line" as any} position={Position.Top} className="!h-4 !-top-2 !opacity-0 cursor-n-resize" />
            <NodeResizeControl variant={"line" as any} position={Position.Bottom} className="!h-4 !-bottom-2 !opacity-0 cursor-s-resize" />
            <NodeResizeControl variant={"line" as any} position={Position.Left} className="!w-4 !-left-2 !opacity-0 cursor-w-resize" />
            <NodeResizeControl variant={"line" as any} position={Position.Right} className="!w-4 !-right-2 !opacity-0 cursor-e-resize" />
            <NodeResizeControl variant={"handle" as any} className="!w-6 !h-6 !-top-3 !-left-3 !opacity-0 absolute top-0 left-0" />
            <NodeResizeControl variant={"handle" as any} className="!w-6 !h-6 !-top-3 !-right-3 !opacity-0 absolute top-0 right-0" />
            <NodeResizeControl variant={"handle" as any} className="!w-6 !h-6 !-bottom-3 !-left-3 !opacity-0 absolute bottom-0 left-0" />
            <NodeResizeControl variant={"handle" as any} className="!w-6 !h-6 !-bottom-3 !-right-3 !opacity-0 absolute bottom-0 right-0" />

            {/* Settings Toolbar */}
            <NodeToolbar
                isVisible={selected && showSettings}
                position={Position.Top}
                className="flex gap-1 p-1.5 rounded-xl shadow-lg shadow-black/[0.08] border animate-scale-in"
                style={{
                    backgroundColor: 'var(--sidebar-bg)',
                    borderColor: 'var(--sidebar-border)',
                    color: 'var(--sidebar-fg)',
                }}
            >
                {/* Color Picker */}
                <div className="relative border-r border-[var(--sidebar-border)] pr-1.5 mr-1">
                    <button
                        onClick={(e) => { e.stopPropagation(); setShowColorMenu(!showColorMenu); }}
                        className={`${toolbarBtnClass} ${toolbarBtnHover} flex items-center gap-1`}
                    >
                        <Palette size={14} color={color} fill={color} />
                        <ChevronDown size={10} className="opacity-40" />
                    </button>

                    {showColorMenu && (
                        <div
                            className="absolute top-full left-0 mt-2 rounded-xl shadow-xl shadow-black/[0.08] border p-2.5 z-50 flex flex-col gap-2 min-w-[150px] animate-scale-in"
                            style={{
                                backgroundColor: 'var(--sidebar-bg)',
                                borderColor: 'var(--sidebar-border)',
                            }}
                        >
                            <div className="text-[10px] font-semibold uppercase tracking-wider opacity-40 px-0.5">Presets</div>
                            <div className="grid grid-cols-4 gap-1.5">
                                {PASTEL_COLORS.map(c => (
                                    <button
                                        key={c}
                                        className={`w-6 h-6 rounded-full border transition-all duration-150 hover:scale-110 ${color === c ? 'ring-2 ring-[var(--primary-color)] ring-offset-1 scale-110' : 'border-[var(--sidebar-border)]'}`}
                                        style={{ backgroundColor: c }}
                                        onClick={() => {
                                            handleStyleChange('color', c);
                                            setShowColorMenu(false);
                                        }}
                                    />
                                ))}
                            </div>
                            <div className="h-px bg-[var(--sidebar-border)] opacity-40" />
                            <div className="text-[10px] font-semibold uppercase tracking-wider opacity-40 px-0.5">Custom</div>
                            <input
                                type="color"
                                value={color}
                                onChange={(e) => handleStyleChange('color', e.target.value)}
                                className="w-full h-7 cursor-pointer rounded-lg overflow-hidden border-none"
                            />
                        </div>
                    )}
                </div>

                {/* Text Formatting */}
                <div className="flex gap-0.5 border-r border-[var(--sidebar-border)] pr-1.5">
                    <button onClick={() => handleStyleChange('bold', !isBold)} className={`${toolbarBtnClass} ${isBold ? toolbarBtnActive : toolbarBtnHover}`}><Bold size={14} /></button>
                    <button onClick={() => handleStyleChange('italic', !isItalic)} className={`${toolbarBtnClass} ${isItalic ? toolbarBtnActive : toolbarBtnHover}`}><Italic size={14} /></button>
                </div>

                {/* Font Size */}
                <div className="flex items-center gap-1 border-r border-[var(--sidebar-border)] pr-1.5">
                    <input
                        type="number"
                        min={12}
                        max={72}
                        value={fontSize}
                        onChange={(e) => handleStyleChange('fontSize', parseInt(e.target.value))}
                        className="w-10 p-1 text-xs border border-[var(--sidebar-border)] rounded-lg text-center bg-transparent focus:ring-1 focus:ring-[var(--primary-color)] outline-none"
                    />
                    <span className="text-[10px] opacity-40">px</span>
                </div>

                {/* Font Family */}
                <div className="flex items-center border-r border-[var(--sidebar-border)] pr-1.5">
                    <select
                        value={fontFamily}
                        onChange={(e) => handleStyleChange('fontFamily', e.target.value)}
                        className="p-1 text-xs bg-transparent border-none outline-none focus:ring-0 cursor-pointer w-16 opacity-70"
                    >
                        <option value="sans">Sans</option>
                        <option value="serif">Serif</option>
                        <option value="mono">Mono</option>
                    </select>
                </div>

                {/* Alignment */}
                <div className="flex gap-0.5">
                    <button onClick={() => handleStyleChange('align', 'left')} className={`${toolbarBtnClass} ${textAlign === 'left' ? toolbarBtnActive : toolbarBtnHover}`}><AlignLeft size={14} /></button>
                    <button onClick={() => handleStyleChange('align', 'center')} className={`${toolbarBtnClass} ${textAlign === 'center' ? toolbarBtnActive : toolbarBtnHover}`}><AlignCenter size={14} /></button>
                    <button onClick={() => handleStyleChange('align', 'right')} className={`${toolbarBtnClass} ${textAlign === 'right' ? toolbarBtnActive : toolbarBtnHover}`}><AlignRight size={14} /></button>
                </div>
            </NodeToolbar>

            {/* Settings Toggle Button */}
            {selected && (
                <div
                    className="absolute -top-3 -right-3 z-50 origin-bottom-left"
                    style={{ transform: `scale(${scale})` }}
                >
                    <button
                        onClick={(e) => { e.stopPropagation(); setShowSettings(!showSettings); }}
                        className="p-1.5 rounded-full shadow-md border transition-all duration-200 hover:scale-110"
                        style={{
                            backgroundColor: 'var(--sidebar-bg)',
                            borderColor: 'var(--sidebar-border)',
                            color: 'var(--sidebar-fg)',
                        }}
                    >
                        <Settings size={12} strokeWidth={1.8} />
                    </button>
                </div>
            )}

            {/* Main Node Content */}
            <div className="relative w-full h-full group">
                <div
                    className={`absolute inset-0 rounded-2xl pointer-events-none z-10 transition-all duration-200 ${
                        selected ? 'ring-2 ring-[var(--primary-color)] ring-offset-1' : 'border border-black/[0.06]'
                    }`}
                    style={{ '--tw-ring-offset-color': 'var(--bg-color)' } as React.CSSProperties}
                />

                <div
                    className="w-full h-full rounded-2xl overflow-hidden transition-shadow duration-300"
                    style={{
                        backgroundColor: color,
                        boxShadow: shadow,
                    }}
                    onDoubleClick={() => setIsEditing(true)}
                >
                    <SmartHandle nodeId={id} position={Position.Top} isVisible={selected} />
                    <SmartHandle nodeId={id} position={Position.Bottom} isVisible={selected} />
                    <SmartHandle nodeId={id} position={Position.Left} isVisible={selected} />
                    <SmartHandle nodeId={id} position={Position.Right} isVisible={selected} />

                    <div className="p-4 h-full flex flex-col">
                        {isEditing ? (
                            <textarea
                                ref={textareaRef}
                                className="w-full h-full bg-transparent border-none resize-none focus:ring-0 font-medium leading-relaxed outline-none"
                                style={{
                                    color: 'var(--node-text, #374151)',
                                    fontWeight: isBold ? 'bold' : 'normal',
                                    fontStyle: isItalic ? 'italic' : 'normal',
                                    textAlign: textAlign,
                                    fontSize: `${fontSize}px`,
                                    fontFamily: FONT_FAMILIES[fontFamily || 'sans'],
                                }}
                                placeholder="Type here..."
                                value={text}
                                onChange={(e) => {
                                    const val = e.target.value;
                                    setText(val);
                                    updateNodeData(id, { text: val });
                                }}
                                onBlur={() => setIsEditing(false)}
                                onKeyDown={(e) => e.stopPropagation()}
                                autoFocus
                            />
                        ) : (
                            <div
                                className="w-full h-full whitespace-pre-wrap font-medium leading-relaxed"
                                style={{
                                    color: 'var(--node-text, #374151)',
                                    fontWeight: isBold ? 'bold' : 'normal',
                                    fontStyle: isItalic ? 'italic' : 'normal',
                                    textAlign: textAlign,
                                    fontSize: `${fontSize}px`,
                                    fontFamily: FONT_FAMILIES[fontFamily || 'sans'],
                                }}
                            >
                                {text || <span className="opacity-20 italic">Double click to edit</span>}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}
