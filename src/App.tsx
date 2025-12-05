import { useEffect, useState, useMemo } from 'react';
import { useAppStore } from './stores/appStore';
import { ReactFlow, Background, MiniMap, Controls } from '@xyflow/react';
import type { Node, Edge, NodeMouseHandler } from '@xyflow/react';
import { NodeModal } from './components/modals/NodeModal';

import '@xyflow/react/dist/style.css';

function App() {
  const { isLoading, nodes, edges, getBlueprint } = useAppStore();
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  useEffect(() => {
    getBlueprint({
      actionBlueprintId: '321',
      tenantId: '123',
    });
  }, [getBlueprint]);

  const selectedNode = useMemo(() => {
    if (!selectedNodeId) return null;
    return nodes.find((n) => n.id === selectedNodeId) || null;
  }, [nodes, selectedNodeId]);

  const handleNodeClick: NodeMouseHandler = (_event, node) => {
    setSelectedNodeId(node.id);
  };

  return isLoading || nodes.length === 0 ? (
    <>loading</>
  ) : (
    <div className="w-screen h-screen">
      <ReactFlow
        nodes={nodes as Node[]}
        edges={edges as Edge[]}
        onNodeClick={handleNodeClick}
        fitView
        proOptions={{ hideAttribution: true }}
      >
        <Background gap={24} size={1} />
        <Controls />
        <MiniMap />
      </ReactFlow>

      {selectedNode && (
        <NodeModal
          data={selectedNode.data}
          node={selectedNode}
          onClose={() => setSelectedNodeId(null)}
        />
      )}
    </div>
  );
}

export default App;
