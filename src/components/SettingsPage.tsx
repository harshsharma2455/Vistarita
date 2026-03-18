import { useState } from 'react';
import { X, Grid as GridIcon, Layout, Check, Palette, Monitor } from 'lucide-react';
import { clsx } from 'clsx';
import { themeRegistry } from '../registry/ThemeRegistry';

interface SettingsPageProps {
    isOpen: boolean;
    onClose: () => void;
    theme: string;
    setTheme: (theme: string) => void;
    showGrid: boolean;
    setShowGrid: (show: boolean) => void;
    snapToGrid: boolean;
    setSnapToGrid: (snap: boolean) => void;
    gridType: 'dots' | 'lines';
    setGridType: (type: 'dots' | 'lines') => void;
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: () => void }) {
    return (
        <button
            onClick={onChange}
            className={clsx(
                "w-10 h-6 rounded-full p-0.5 transition-colors duration-200",
                checked ? "bg-[var(--primary-color)]" : "bg-[var(--sidebar-border)]"
            )}
        >
            <div className={clsx(
                "w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200",
                checked ? "translate-x-4" : "translate-x-0"
            )} />
        </button>
    );
}

export function SettingsPage({
    isOpen, onClose,
    theme, setTheme,
    showGrid, setShowGrid,
    snapToGrid, setSnapToGrid,
    gridType, setGridType
}: SettingsPageProps) {
    const [activeTab, setActiveTab] = useState<'appearance' | 'grid'>('appearance');

    if (!isOpen) return null;

    const themes = Object.values(themeRegistry);

    const tabBtnClass = "flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200";

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fade-in">
            <div
                className="w-[860px] h-[560px] rounded-2xl shadow-2xl shadow-black/[0.15] flex overflow-hidden border animate-scale-in"
                style={{
                    backgroundColor: 'var(--sidebar-bg)',
                    borderColor: 'var(--sidebar-border)',
                    color: 'var(--sidebar-fg)',
                }}
            >

                {/* Sidebar */}
                <div className="w-56 border-r p-4 flex flex-col gap-1" style={{ borderColor: 'var(--sidebar-border)' }}>
                    <h2 className="text-lg font-semibold px-4 py-3 mb-2">Settings</h2>

                    <button
                        onClick={() => setActiveTab('appearance')}
                        className={clsx(
                            tabBtnClass,
                            activeTab === 'appearance'
                                ? "bg-[var(--sidebar-active-bg)] text-[var(--sidebar-active-fg)] shadow-sm"
                                : "hover:bg-[var(--sidebar-active-bg)]/30"
                        )}
                    >
                        <Palette size={16} strokeWidth={1.8} />
                        Appearance
                    </button>

                    <button
                        onClick={() => setActiveTab('grid')}
                        className={clsx(
                            tabBtnClass,
                            activeTab === 'grid'
                                ? "bg-[var(--sidebar-active-bg)] text-[var(--sidebar-active-fg)] shadow-sm"
                                : "hover:bg-[var(--sidebar-active-bg)]/30"
                        )}
                    >
                        <GridIcon size={16} strokeWidth={1.8} />
                        Grid & Snapping
                    </button>
                </div>

                {/* Content Area */}
                <div className="flex-1 flex flex-col relative" style={{ backgroundColor: 'var(--bg-color)' }}>
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 rounded-xl transition-colors duration-200 z-10 hover:bg-[var(--sidebar-active-bg)]/30"
                        style={{ color: 'var(--sidebar-fg)' }}
                    >
                        <X size={18} strokeWidth={1.8} />
                    </button>

                    <div className="flex-1 overflow-y-auto p-8">

                        {/* Appearance Tab */}
                        {activeTab === 'appearance' && (
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-xl font-semibold mb-1" style={{ color: 'var(--text-color)' }}>Theme</h3>
                                    <p className="text-sm opacity-50 mb-5">Choose how your canvas looks and feels.</p>

                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                        {themes.map((t) => (
                                            <button
                                                key={t.id}
                                                onClick={() => setTheme(t.id)}
                                                className={clsx(
                                                    "group relative flex flex-col overflow-hidden rounded-xl border-2 text-left transition-all duration-200 hover:scale-[1.02]",
                                                    theme === t.id
                                                        ? "border-[var(--primary-color)] shadow-md"
                                                        : "border-[var(--sidebar-border)] hover:border-[var(--primary-color)]/30"
                                                )}
                                            >
                                                {/* Preview */}
                                                <div
                                                    className="h-20 w-full relative"
                                                    style={{ backgroundColor: t.colors.background }}
                                                >
                                                    {/* Dots pattern */}
                                                    <div className="absolute inset-0 opacity-30" style={{
                                                        backgroundImage: `radial-gradient(circle at 1px 1px, ${t.canvas.dotColor} 1px, transparent 0)`,
                                                        backgroundSize: '12px 12px'
                                                    }} />
                                                    {/* Fake nodes */}
                                                    <div
                                                        className="absolute top-3 left-3 w-14 h-10 rounded-lg border shadow-sm"
                                                        style={{ backgroundColor: t.node.noteBg, borderColor: t.node.border }}
                                                    />
                                                    <div
                                                        className="absolute top-6 right-6 w-8 h-8 rounded-full border shadow-sm"
                                                        style={{ backgroundColor: t.node.shapeBg, borderColor: t.node.border }}
                                                    />
                                                </div>

                                                {/* Label */}
                                                <div
                                                    className="px-3 py-2 border-t flex items-center justify-between"
                                                    style={{
                                                        backgroundColor: 'var(--sidebar-bg)',
                                                        borderColor: 'var(--sidebar-border)',
                                                    }}
                                                >
                                                    <span className="text-xs font-medium">{t.label}</span>
                                                    {theme === t.id && (
                                                        <div className="w-4 h-4 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--primary-color)', color: 'var(--primary-fg)' }}>
                                                            <Check size={10} strokeWidth={3} />
                                                        </div>
                                                    )}
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Grid Tab */}
                        {activeTab === 'grid' && (
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-xl font-semibold mb-1" style={{ color: 'var(--text-color)' }}>Grid System</h3>
                                    <p className="text-sm opacity-50 mb-5">Customize your spatial reference guides.</p>

                                    <div className="flex flex-col gap-3 max-w-lg">

                                        {/* Show Grid */}
                                        <div
                                            className="flex items-center justify-between p-4 rounded-xl border"
                                            style={{
                                                borderColor: 'var(--sidebar-border)',
                                                backgroundColor: 'var(--sidebar-bg)',
                                            }}
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 rounded-lg opacity-60" style={{ backgroundColor: 'var(--sidebar-active-bg)' }}>
                                                    <Layout size={16} strokeWidth={1.8} />
                                                </div>
                                                <div>
                                                    <div className="text-sm font-medium">Show Grid</div>
                                                    <div className="text-xs opacity-40">Display background pattern</div>
                                                </div>
                                            </div>
                                            <Toggle checked={showGrid} onChange={() => setShowGrid(!showGrid)} />
                                        </div>

                                        {/* Grid Type */}
                                        <div
                                            className="flex items-center justify-between p-4 rounded-xl border"
                                            style={{
                                                borderColor: 'var(--sidebar-border)',
                                                backgroundColor: 'var(--sidebar-bg)',
                                            }}
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 rounded-lg opacity-60" style={{ backgroundColor: 'var(--sidebar-active-bg)' }}>
                                                    <GridIcon size={16} strokeWidth={1.8} />
                                                </div>
                                                <div>
                                                    <div className="text-sm font-medium">Grid Style</div>
                                                    <div className="text-xs opacity-40">Dots or lines</div>
                                                </div>
                                            </div>
                                            <div className="flex p-0.5 rounded-lg border" style={{ borderColor: 'var(--sidebar-border)', backgroundColor: 'var(--sidebar-active-bg)' }}>
                                                <button
                                                    onClick={() => setGridType('dots')}
                                                    className={clsx(
                                                        "px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-200",
                                                        gridType === 'dots'
                                                            ? "bg-[var(--primary-color)] text-[var(--primary-fg)] shadow-sm"
                                                            : "opacity-50 hover:opacity-80"
                                                    )}
                                                >
                                                    Dots
                                                </button>
                                                <button
                                                    onClick={() => setGridType('lines')}
                                                    className={clsx(
                                                        "px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-200",
                                                        gridType === 'lines'
                                                            ? "bg-[var(--primary-color)] text-[var(--primary-fg)] shadow-sm"
                                                            : "opacity-50 hover:opacity-80"
                                                    )}
                                                >
                                                    Lines
                                                </button>
                                            </div>
                                        </div>

                                        {/* Snap to Grid */}
                                        <div
                                            className="flex items-center justify-between p-4 rounded-xl border"
                                            style={{
                                                borderColor: 'var(--sidebar-border)',
                                                backgroundColor: 'var(--sidebar-bg)',
                                            }}
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 rounded-lg opacity-60" style={{ backgroundColor: 'var(--sidebar-active-bg)' }}>
                                                    <Monitor size={16} strokeWidth={1.8} />
                                                </div>
                                                <div>
                                                    <div className="text-sm font-medium">Snap to Grid</div>
                                                    <div className="text-xs opacity-40">Align items when dragging</div>
                                                </div>
                                            </div>
                                            <Toggle checked={snapToGrid} onChange={() => setSnapToGrid(!snapToGrid)} />
                                        </div>

                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
