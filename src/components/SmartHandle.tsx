import React, { useCallback } from 'react';
import { Handle, Position, useReactFlow, Node, useViewport } from '@xyflow/react';
import { Plus } from 'lucide-react';

type SmartHandleProps = {
    nodeId: string;
    position: Position;
    isVisible: boolean;
};

export const SmartHandle = ({ nodeId, position, isVisible }: SmartHandleProps) => {
    const { getNode, addNodes, addEdges } = useReactFlow();
    const { zoom } = useViewport();
    const scale = Math.min(2.5, Math.max(1, 1 / zoom));

    const handleClick = useCallback((e: React.MouseEvent) => {
        e.stopPropagation();

        const currentNode = getNode(nodeId);
        if (!currentNode) return;

        const offset = 300;
        let newPos = { ...currentNode.position };
        let targetHandleId = '';
        let sourceHandleId = `source-${position}`;

        switch (position) {
            case Position.Top:
                newPos.y -= offset;
                targetHandleId = 'target-bottom';
                break;
            case Position.Bottom:
                newPos.y += offset;
                targetHandleId = 'target-top';
                break;
            case Position.Left:
                newPos.x -= offset;
                targetHandleId = 'target-right';
                break;
            case Position.Right:
                newPos.x += offset;
                targetHandleId = 'target-left';
                break;
        }

        const newNodeId = Math.random().toString(36).substr(2, 9);

        const newNode: Node = {
            ...currentNode,
            id: newNodeId,
            position: newPos,
            selected: false,
            data: { ...currentNode.data },
        };

        addNodes(newNode);
        addEdges({
            id: `e-${nodeId}-${newNodeId}`,
            source: nodeId,
            target: newNodeId,
            sourceHandle: sourceHandleId,
            targetHandle: targetHandleId,
            type: 'default',
        });

    }, [nodeId, position, getNode, addNodes, addEdges]);

    const positionClasses = {
        [Position.Top]: "-top-2.5 left-1/2 -translate-x-1/2",
        [Position.Bottom]: "-bottom-2.5 left-1/2 -translate-x-1/2",
        [Position.Left]: "-left-2.5 top-1/2 -translate-y-1/2",
        [Position.Right]: "-right-2.5 top-1/2 -translate-y-1/2",
    }[position];

    return (
        <>
            {/* Visible Source Handle */}
            <div
                className={`absolute ${positionClasses} z-50 transition-all duration-200 ${isVisible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
                style={{ transform: `translate(${position === Position.Left || position === Position.Right ? '0, -50%' : '-50%, 0'}) scale(${scale})` }}
            >
                <Handle
                    id={`source-${position}`}
                    type="source"
                    position={position}
                    onClick={handleClick}
                    className="!w-5 !h-5 !rounded-full !flex !items-center !justify-center transition-all duration-200 cursor-pointer !border"
                    style={{
                        backgroundColor: 'var(--sidebar-bg, #fff)',
                        borderColor: 'var(--sidebar-border, #e5e5e5)',
                    }}
                >
                    <Plus size={10} className="pointer-events-none" style={{ color: 'var(--sidebar-fg, #999)' }} />
                </Handle>
            </div>

            {/* Hidden Target Handle */}
            <Handle
                id={`target-${position}`}
                type="target"
                position={position}
                className="!w-3 !h-3 !opacity-0"
            />
        </>
    );
};
