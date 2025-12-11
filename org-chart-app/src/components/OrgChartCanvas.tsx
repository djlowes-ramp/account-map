/**
 * OrgChartCanvas Component
 * 
 * Main canvas component that renders the org chart using React Flow.
 * Handles node positioning, edge rendering, and user interactions.
 */

import { useCallback, useEffect, useMemo } from 'react';
import {
  ReactFlow,
  Controls,
  Background,
  MiniMap,
  useNodesState,
  useEdgesState,
  ConnectionMode,
  BackgroundVariant,
} from '@xyflow/react';
import type { Node, Edge, NodeMouseHandler } from '@xyflow/react';
import type { OrgPerson, OrgRelationship } from '../types';
import { getLayoutedElements } from '../utils/layoutUtils';
import NodeCard from './NodeCard';

interface OrgChartCanvasProps {
  persons: OrgPerson[];
  relationships: OrgRelationship[];
  selectedPersonId: string | null;
  onNodeClick: (personId: string) => void;
  onLayoutChange: (positions: Map<string, { x: number; y: number }>) => void;
}

// Define custom node types
const nodeTypes = {
  orgCard: NodeCard,
};

const OrgChartCanvas = ({
  persons,
  relationships,
  selectedPersonId,
  onNodeClick,
  onLayoutChange,
}: OrgChartCanvasProps) => {
  // Convert persons to React Flow nodes
  const initialNodes: Node[] = useMemo(
    () =>
      persons.map((person) => ({
        id: person.id,
        type: 'orgCard',
        position: person.position || { x: 0, y: 0 },
        data: {
          ...person,
          isSelected: person.id === selectedPersonId,
        },
      })),
    [persons, selectedPersonId]
  );

  // Convert relationships to React Flow edges
  const initialEdges: Edge[] = useMemo(
    () =>
      relationships.map((rel, index) => ({
        id: `edge-${rel.fromId}-${rel.toId}-${index}`,
        source: rel.fromId,
        target: rel.toId,
        type: 'smoothstep',
        animated: rel.type === 'dotted',
        style: {
          stroke: rel.type === 'solid' ? '#374151' : '#9ca3af',
          strokeWidth: rel.type === 'solid' ? 2 : 1.5,
          strokeDasharray: rel.type === 'dotted' ? '5, 5' : 'none',
        },
        label: rel.label,
        labelStyle: {
          fill: '#6b7280',
          fontSize: 11,
          fontWeight: 500,
        },
        labelBgStyle: {
          fill: 'white',
          fillOpacity: 0.9,
        },
        labelBgPadding: [4, 2] as [number, number],
        labelBgBorderRadius: 4,
      })),
    [relationships]
  );

  // Apply automatic layout
  const { nodes: layoutedNodes, edges: layoutedEdges } = useMemo(
    () => getLayoutedElements(initialNodes, initialEdges, 'TB'),
    [initialNodes, initialEdges]
  );

  // React Flow state
  const [nodes, setNodes, onNodesChange] = useNodesState(layoutedNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(layoutedEdges);

  // Update nodes when persons or selection changes
  useEffect(() => {
    const { nodes: newLayoutedNodes, edges: newLayoutedEdges } = getLayoutedElements(
      initialNodes,
      initialEdges,
      'TB'
    );
    setNodes(newLayoutedNodes);
    setEdges(newLayoutedEdges);
  }, [persons, relationships, selectedPersonId, initialNodes, initialEdges, setNodes, setEdges]);

  // Handle node click
  const handleNodeClick: NodeMouseHandler = useCallback(
    (_event, node) => {
      onNodeClick(node.id);
    },
    [onNodeClick]
  );

  // Handle node drag end - save positions
  const handleNodeDragStop = useCallback(() => {
    const positions = new Map<string, { x: number; y: number }>();
    nodes.forEach((node) => {
      positions.set(node.id, { x: node.position.x, y: node.position.y });
    });
    onLayoutChange(positions);
  }, [nodes, onLayoutChange]);

  // MiniMap node color
  const minimapNodeColor = useCallback(
    (node: Node) => {
      if (node.id === selectedPersonId) return '#6366f1';
      const nodeData = node.data as { isDRI?: boolean };
      if (nodeData?.isDRI) return '#f59e0b';
      return '#e5e7eb';
    },
    [selectedPersonId]
  );

  return (
    <div className="w-full h-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={handleNodeClick}
        onNodeDragStop={handleNodeDragStop}
        nodeTypes={nodeTypes}
        connectionMode={ConnectionMode.Loose}
        fitView
        fitViewOptions={{ padding: 0.2, maxZoom: 1 }}
        minZoom={0.1}
        maxZoom={2}
        defaultEdgeOptions={{
          type: 'smoothstep',
        }}
        proOptions={{ hideAttribution: true }}
      >
        <Background color="#e5e7eb" variant={BackgroundVariant.Dots} gap={20} size={1} />
        <Controls
          className="bg-white rounded-lg shadow-md border border-gray-200"
          showInteractive={false}
        />
        <MiniMap
          nodeColor={minimapNodeColor}
          nodeStrokeWidth={3}
          zoomable
          pannable
          className="bg-white rounded-lg shadow-md border border-gray-200"
        />
      </ReactFlow>
    </div>
  );
};

export default OrgChartCanvas;
