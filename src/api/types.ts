import z from 'zod';

export const ID = z.number().int();

export const NodeSchema = z.object({
  id: ID,
});

export interface GetNodesParams {
  actionBlueprintId: string;
  tenantId: string;
}

export interface Blueprint {
  id: string;
  tenant_id: string;
  name: string;
  description: string;
  category: string;
  nodes: Node[];
  edges: Edge[];
  forms: Form[];
}

export interface FieldMapping {
  label: string;
  value: string;
  source: string;
}

export interface DependencyForm {
  nodeId: string;
  nodeName: string;
  formId: string;
  formFields: string[];
}

export interface DependencyData {
  directDependencies: DependencyForm[];
  transitiveDependencies: DependencyForm[];
}

export interface GraphNodeData {
  id: string;
  component_key: string;
  component_type: string;
  component_id: string;
  name: string;
  prerequisites: string[];
  permitted_roles: string[];
  sla_duration: { number: number; unit: string };
  approval_required: boolean;
  approval_roles: string[];
  formFields: string[];
  dependencyData: DependencyData;
  input_mapping: Record<string, FieldMapping>;
}

export interface Node {
  id: string;
  type: string;
  position: { x: number; y: number };
  data: GraphNodeData;
}

export interface Edge {
  source: string;
  target: string;
}

export interface Form {
  id: string;
  name: string;
  description: string;
  is_reusable: boolean;
  field_schema: {
    properties: Record<string, unknown>;
  };
}
