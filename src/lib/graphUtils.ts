import type {
  Node,
  Edge,
  Form,
  DependencyData,
  DependencyForm,
} from '@/api/types';

export function buildDependencyData(
  node: Node,
  allNodes: Node[],
  forms: Form[],
): DependencyData {
  const directDeps: DependencyForm[] = [];
  const transitiveDeps: DependencyForm[] = [];

  for (const depId of node.data.prerequisites) {
    const depNode = allNodes.find((n) => n.id === depId);
    if (depNode) {
      const depForm = forms.find((f) => f.id === depNode.data.component_id);
      if (depForm) {
        directDeps.push({
          nodeId: depNode.id,
          nodeName: depNode.data.name,
          formId: depNode.data.component_id,
          formFields: Object.keys(depForm.field_schema.properties || {}),
        });
      }
    }
  }

  const visited = new Set<string>();
  const queue = [...node.data.prerequisites];

  while (queue.length > 0) {
    const currentId = queue.shift()!;
    if (visited.has(currentId)) continue;

    visited.add(currentId);
    const currentNode = allNodes.find((n) => n.id === currentId);
    if (currentNode) {
      if (!node.data.prerequisites.includes(currentId)) {
        const form = forms.find((f) => f.id === currentNode.data.component_id);
        if (form) {
          transitiveDeps.push({
            nodeId: currentNode.id,
            nodeName: currentNode.data.name,
            formId: currentNode.data.component_id,
            formFields: Object.keys(form.field_schema.properties || {}),
          });
        }
      }

      queue.push(...currentNode.data.prerequisites);
    }
  }

  return {
    directDependencies: directDeps,
    transitiveDependencies: transitiveDeps,
  };
}

export function convertNodes(nodes: Node[], forms: Form[]) {
  return nodes.map((item) => {
    const form = forms.find((f) => f.id === item.data.component_id);
    const formFields = form
      ? Object.keys(form.field_schema.properties || {})
      : [];

    const input_mapping = { ...(item.data.input_mapping || {}) };

    return {
      ...item,
      type: 'nodeDialog',
      data: {
        ...item.data,
        label: item.data.name,
        formFields,
        dependencyData: buildDependencyData(item, nodes, forms),
        input_mapping,
      },
    };
  });
}

export function convertEdges(edges: Edge[]) {
  return edges.map((item, index) => {
    return {
      ...item,
      id: `${item.source}-${item.target}-${index}`,
    };
  });
}
