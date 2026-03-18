import { useEffect, useState, useRef } from 'react';
import { Node, Edge } from '@xyflow/react';
import { Session, AuthChangeEvent } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';

const LOCAL_STORAGE_KEY = 'vistarita-canvas';

export function useSupabasePersistence(
    nodes: Node[],
    edges: Edge[],
    setNodes: (nodes: Node[]) => void,
    setEdges: (edges: Edge[]) => void,
    // Settings State
    theme: string,
    setTheme: (t: string) => void,
    gridType: 'dots' | 'lines',
    setGridType: (t: 'dots' | 'lines') => void,
    showGrid: boolean,
    setShowGrid: (v: boolean) => void,
    snapToGrid: boolean,
    setSnapToGrid: (v: boolean) => void
) {
    const [session, setSession] = useState<Session | null>(null);
    const [canvasId, setCanvasId] = useState<string | null>(null);
    const [isLoaded, setIsLoaded] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const isLocalMode = !supabase;
    const initialLoadDone = useRef(false);

    // Local-only mode: load from localStorage and mark as ready
    useEffect(() => {
        if (!isLocalMode) return;
        try {
            const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
            if (saved) {
                const data = JSON.parse(saved);
                if (data.nodes) setNodes(data.nodes);
                if (data.edges) setEdges(data.edges);
                if (data.settings) {
                    if (data.settings.theme) setTheme(data.settings.theme);
                    if (data.settings.gridType) setGridType(data.settings.gridType);
                    if (typeof data.settings.showGrid === 'boolean') setShowGrid(data.settings.showGrid);
                    if (typeof data.settings.snapToGrid === 'boolean') setSnapToGrid(data.settings.snapToGrid);
                }
            }
        } catch (e) {
            console.warn('Failed to load local canvas:', e);
        }
        initialLoadDone.current = true;
        setIsLoaded(true);
    }, []);

    // Local-only mode: auto-save to localStorage
    useEffect(() => {
        if (!isLocalMode || !initialLoadDone.current) return;
        const save = setTimeout(() => {
            try {
                localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify({
                    nodes,
                    edges,
                    settings: { theme, gridType, showGrid, snapToGrid }
                }));
            } catch (e) {
                console.warn('Failed to save local canvas:', e);
            }
        }, 1000);
        return () => clearTimeout(save);
    }, [nodes, edges, theme, gridType, showGrid, snapToGrid, isLocalMode]);

    // 1. Check Auth Session (Supabase mode only)
    useEffect(() => {
        if (!supabase) return;
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session as Session | null);
        });

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event: AuthChangeEvent, session: Session | null) => {
            setSession(session);
        });

        return () => subscription.unsubscribe();
    }, []);

    // 2. Load or Create Canvas for User
    useEffect(() => {
        if (!session?.user) return;
        if (!supabase) return;

        const loadCanvas = async () => {
            if (!supabase) return;
            try {
                setError(null);
                console.log('Loading canvas for user:', session.user.id);

                // Try to find an existing canvas for this user
                const { data: canvases, error: fetchError } = await supabase
                    .from('canvases')
                    .select('*')
                    .eq('user_id', session.user.id)
                    .limit(1);

                if (fetchError) throw fetchError;

                if (canvases && canvases.length > 0) {
                    console.log('Found existing canvas:', canvases[0].id);
                    const canvas = canvases[0];
                    setCanvasId(canvas.id);
                    if (canvas.content) {
                        setNodes(canvas.content.nodes || []);
                        setEdges(canvas.content.edges || []);

                        // Load Settings if they exist
                        if (canvas.content.settings) {
                            const s = canvas.content.settings;
                            if (s.theme) setTheme(s.theme);
                            if (s.gridType) setGridType(s.gridType);
                            // Explicit check for boolean to avoid overwriting with undefined
                            if (typeof s.showGrid === 'boolean') setShowGrid(s.showGrid);
                            if (typeof s.snapToGrid === 'boolean') setSnapToGrid(s.snapToGrid);
                        }
                    }
                } else {
                    console.log('Creating new canvas...');
                    // Create new default canvas
                    const { data: newCanvas, error: createError } = await supabase
                        .from('canvases')
                        .insert([
                            {
                                user_id: session.user.id,
                                title: 'My First Canvas',
                                content: {
                                    nodes: [],
                                    edges: [],
                                    settings: {
                                        theme, gridType, showGrid, snapToGrid
                                    }
                                },
                            },
                        ])
                        .select()
                        .single();

                    if (createError) throw createError;
                    console.log('Created new canvas:', newCanvas.id);
                    setCanvasId(newCanvas.id);
                }
            } catch (err: any) {
                console.error('Error loading/creating canvas:', err);
                setError(err.message || 'Failed to load canvas');
            } finally {
                setIsLoaded(true);
            }
        };

        loadCanvas();
    }, [session, setNodes, setEdges, setTheme, setGridType, setShowGrid, setSnapToGrid]);

    // 3. Auto-Save
    useEffect(() => {
        if (!session?.user || !canvasId || !isLoaded) return;
        if (!supabase) return;

        const save = setTimeout(async () => {
            if (!supabase) return;
            try {
                console.log('Auto-saving...');
                const { error: saveError } = await supabase
                    .from('canvases')
                    .update({
                        content: {
                            nodes,
                            edges,
                            settings: {
                                theme,
                                gridType,
                                showGrid,
                                snapToGrid
                            }
                        },
                        updated_at: new Date().toISOString(),
                    })
                    .eq('id', canvasId);

                if (saveError) throw saveError;
                console.log('Save successful');
            } catch (err: any) {
                console.error('Error saving canvas:', err);
                setError(err.message || 'Failed to save changes');
            }
        }, 1000); // Debounce 1s

        return () => clearTimeout(save);
    }, [nodes, edges, theme, gridType, showGrid, snapToGrid, session, canvasId, isLoaded]);

    return { session, isLoaded, error, isLocalMode };
}
