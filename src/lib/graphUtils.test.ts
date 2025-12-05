import { describe, it, expect } from 'vitest';
import { buildDependencyData, convertNodes, convertEdges } from './graphUtils';
import type { Node, Edge, Form } from '@/api/types';

describe('graphUtils', () => {
  describe('buildDependencyData', () => {
    it('should identify direct dependencies', () => {
      const currentNode: Node = {
        id: 'node1',
        type: 'test',
        position: { x: 0, y: 0 },
        data: {
          id: 'data1',
          component_key: 'key1',
          component_type: 'type1',
          component_id: 'form1',
          name: 'Node 1',
          prerequisites: ['node2'],
          permitted_roles: [],
          sla_duration: { number: 1, unit: 'day' },
          approval_required: false,
          approval_roles: [],
          formFields: [],
          dependencyData: {
            directDependencies: [],
            transitiveDependencies: [],
          },
          input_mapping: {},
        },
      };

      const allNodes: Node[] = [
        currentNode,
        {
          id: 'node2',
          type: 'test',
          position: { x: 10, y: 10 },
          data: {
            id: 'data2',
            component_key: 'key2',
            component_type: 'type2',
            component_id: 'form2',
            name: 'Node 2',
            prerequisites: [],
            permitted_roles: [],
            sla_duration: { number: 1, unit: 'day' },
            approval_required: false,
            approval_roles: [],
            formFields: [],
            dependencyData: {
              directDependencies: [],
              transitiveDependencies: [],
            },
            input_mapping: {},
          },
        },
      ];

      const forms: Form[] = [
        {
          id: 'form2',
          name: 'Form 2',
          description: 'Test form',
          is_reusable: true,
          field_schema: {
            properties: {
              field1: { type: 'string' },
              field2: { type: 'number' },
            },
          },
        },
      ];

      const result = buildDependencyData(currentNode, allNodes, forms);

      expect(result.directDependencies).toHaveLength(1);
      expect(result.directDependencies[0]).toEqual({
        nodeId: 'node2',
        nodeName: 'Node 2',
        formId: 'form2',
        formFields: ['field1', 'field2'],
      });
      expect(result.transitiveDependencies).toHaveLength(0);
    });

    it('should identify transitive dependencies', () => {
      const currentNode: Node = {
        id: 'node1',
        type: 'test',
        position: { x: 0, y: 0 },
        data: {
          id: 'data1',
          component_key: 'key1',
          component_type: 'type1',
          component_id: 'form1',
          name: 'Node 1',
          prerequisites: ['node2'],
          permitted_roles: [],
          sla_duration: { number: 1, unit: 'day' },
          approval_required: false,
          approval_roles: [],
          formFields: [],
          dependencyData: {
            directDependencies: [],
            transitiveDependencies: [],
          },
          input_mapping: {},
        },
      };

      const allNodes: Node[] = [
        currentNode,
        {
          id: 'node2',
          type: 'test',
          position: { x: 10, y: 10 },
          data: {
            id: 'data2',
            component_key: 'key2',
            component_type: 'type2',
            component_id: 'form2',
            name: 'Node 2',
            prerequisites: ['node3'],
            permitted_roles: [],
            sla_duration: { number: 1, unit: 'day' },
            approval_required: false,
            approval_roles: [],
            formFields: [],
            dependencyData: {
              directDependencies: [],
              transitiveDependencies: [],
            },
            input_mapping: {},
          },
        },
        {
          id: 'node3',
          type: 'test',
          position: { x: 20, y: 20 },
          data: {
            id: 'data3',
            component_key: 'key3',
            component_type: 'type3',
            component_id: 'form3',
            name: 'Node 3',
            prerequisites: [],
            permitted_roles: [],
            sla_duration: { number: 1, unit: 'day' },
            approval_required: false,
            approval_roles: [],
            formFields: [],
            dependencyData: {
              directDependencies: [],
              transitiveDependencies: [],
            },
            input_mapping: {},
          },
        },
      ];

      const forms: Form[] = [
        {
          id: 'form2',
          name: 'Form 2',
          description: 'Test form 2',
          is_reusable: true,
          field_schema: {
            properties: {
              field1: { type: 'string' },
            },
          },
        },
        {
          id: 'form3',
          name: 'Form 3',
          description: 'Test form 3',
          is_reusable: true,
          field_schema: {
            properties: {
              field2: { type: 'number' },
            },
          },
        },
      ];

      const result = buildDependencyData(currentNode, allNodes, forms);

      expect(result.directDependencies).toHaveLength(1);
      expect(result.directDependencies[0].nodeId).toBe('node2');

      expect(result.transitiveDependencies).toHaveLength(1);
      expect(result.transitiveDependencies[0]).toEqual({
        nodeId: 'node3',
        nodeName: 'Node 3',
        formId: 'form3',
        formFields: ['field2'],
      });
    });

    it('should handle circular dependencies safely', () => {
      const node1: Node = {
        id: 'node1',
        type: 'test',
        position: { x: 0, y: 0 },
        data: {
          id: 'data1',
          component_key: 'key1',
          component_type: 'type1',
          component_id: 'form1',
          name: 'Node 1',
          prerequisites: ['node2'],
          permitted_roles: [],
          sla_duration: { number: 1, unit: 'day' },
          approval_required: false,
          approval_roles: [],
          formFields: [],
          dependencyData: {
            directDependencies: [],
            transitiveDependencies: [],
          },
          input_mapping: {},
        },
      };

      const node2: Node = {
        id: 'node2',
        type: 'test',
        position: { x: 10, y: 10 },
        data: {
          id: 'data2',
          component_key: 'key2',
          component_type: 'type2',
          component_id: 'form2',
          name: 'Node 2',
          prerequisites: ['node1'],
          permitted_roles: [],
          sla_duration: { number: 1, unit: 'day' },
          approval_required: false,
          approval_roles: [],
          formFields: [],
          dependencyData: {
            directDependencies: [],
            transitiveDependencies: [],
          },
          input_mapping: {},
        },
      };

      const allNodes: Node[] = [node1, node2];

      const forms: Form[] = [
        {
          id: 'form2',
          name: 'Form 2',
          description: 'Test form',
          is_reusable: true,
          field_schema: {
            properties: {
              field1: { type: 'string' },
            },
          },
        },
      ];

      const result = buildDependencyData(node1, allNodes, forms);

      expect(result.directDependencies).toHaveLength(1);
      expect(result.directDependencies[0].nodeId).toBe('node2');
    });
  });

  describe('convertNodes', () => {
    it('should convert nodes and add form fields', () => {
      const nodes: Node[] = [
        {
          id: 'node1',
          type: 'original',
          position: { x: 0, y: 0 },
          data: {
            id: 'data1',
            component_key: 'key1',
            component_type: 'type1',
            component_id: 'form1',
            name: 'Node 1',
            prerequisites: [],
            permitted_roles: [],
            sla_duration: { number: 1, unit: 'day' },
            approval_required: false,
            approval_roles: [],
            formFields: [],
            dependencyData: {
              directDependencies: [],
              transitiveDependencies: [],
            },
            input_mapping: {},
          },
        },
      ];

      const forms: Form[] = [
        {
          id: 'form1',
          name: 'Form 1',
          description: 'Test form',
          is_reusable: true,
          field_schema: {
            properties: {
              field1: { type: 'string' },
              field2: { type: 'number' },
            },
          },
        },
      ];

      const result = convertNodes(nodes, forms);

      expect(result).toHaveLength(1);
      expect(result[0]).toEqual({
        ...nodes[0],
        type: 'nodeDialog',
        data: {
          ...nodes[0].data,
          label: 'Node 1',
          formFields: ['field1', 'field2'],
          dependencyData: {
            directDependencies: [],
            transitiveDependencies: [],
          },
          input_mapping: {},
        },
      });
    });

    it('should handle nodes without corresponding forms', () => {
      const nodes: Node[] = [
        {
          id: 'node1',
          type: 'original',
          position: { x: 0, y: 0 },
          data: {
            id: 'data1',
            component_key: 'key1',
            component_type: 'type1',
            component_id: 'nonexistent-form',
            name: 'Node 1',
            prerequisites: [],
            permitted_roles: [],
            sla_duration: { number: 1, unit: 'day' },
            approval_required: false,
            approval_roles: [],
            formFields: [],
            dependencyData: {
              directDependencies: [],
              transitiveDependencies: [],
            },
            input_mapping: {},
          },
        },
      ];

      const forms: Form[] = [];

      const result = convertNodes(nodes, forms);

      expect(result).toHaveLength(1);
      expect(result[0].data.formFields).toEqual([]);
    });
  });

  describe('convertEdges', () => {
    it('should add unique IDs to edges based on source and target', () => {
      const edges: Edge[] = [
        { source: 'node1', target: 'node2' },
        { source: 'node2', target: 'node3' },
      ];

      const result = convertEdges(edges);

      expect(result).toHaveLength(2);
      expect(result[0].id).toBe('node1-node2-0');
      expect(result[1].id).toBe('node2-node3-1');
    });

    it('should maintain other edge properties', () => {
      const edges: Edge[] = [{ source: 'node1', target: 'node2' }];

      const result = convertEdges(edges);

      expect(result[0]).toMatchObject({
        source: 'node1',
        target: 'node2',
      });
    });
  });
});
