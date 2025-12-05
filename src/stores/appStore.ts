import { fetchNodes } from '@/api/graphService';
import { convertNodes, convertEdges } from '@/lib/graphUtils';
import type {
  GetNodesParams,
  FieldMapping,
  Node,
  Edge,
} from '@/api/types';
import { create } from 'zustand';

interface AppStore {
  isLoading: boolean;
  nodes: Node[];
  edges: Edge[];
  getBlueprint: (params: GetNodesParams) => Promise<void>;
  updateFieldMapping: (
    nodeId: string,
    fieldName: string,
    mapping: FieldMapping,
  ) => void;
  removeFieldMapping: (nodeId: string, fieldName: string) => void;
}

export const useAppStore = create<AppStore>((set) => ({
  isLoading: false,
  nodes: [],
  edges: [],
  getBlueprint: async (params: GetNodesParams) => {
    set({ isLoading: true });
    try {
      const blueprint = await fetchNodes(params);

      const convertedNodes = convertNodes(blueprint.nodes, blueprint.forms);
      const convertedEdges = convertEdges(blueprint.edges);

      set({
        nodes: convertedNodes,
        edges: convertedEdges,
      });
    } catch (error) {
      console.error(error);
      throw Error;
    } finally {
      set({ isLoading: false });
    }
  },
  updateFieldMapping: (nodeId, fieldName, mapping) => {
    set((state) => {
      if (!state.nodes) return state;

      const updatedNodes = state.nodes.map((node) => {
        if (node.id === nodeId) {
          const updatedInputMapping = {
            ...node.data.input_mapping,
            [fieldName]: mapping,
          };

          return {
            ...node,
            data: {
              ...node.data,
              input_mapping: updatedInputMapping,
            },
          };
        }
        return { ...node };
      });

      return {
        ...state,
        nodes: [...updatedNodes],
      };
    });
  },
  removeFieldMapping: (nodeId, fieldName) => {
    set((state) => {
      if (!state.nodes) return state;

      const updatedNodes = state.nodes.map((node) => {
        if (node.id === nodeId) {
          const currentInputMapping = { ...(node.data.input_mapping || {}) };

          delete currentInputMapping[fieldName];

          return {
            ...node,
            data: {
              ...node.data,
              input_mapping: { ...currentInputMapping },
            },
          };
        }
        return { ...node };
      });

      return {
        ...state,
        nodes: [...updatedNodes],
      };
    });
  },
}));
