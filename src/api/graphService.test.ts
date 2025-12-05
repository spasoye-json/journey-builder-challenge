import { describe, it, expect, vi, beforeEach } from 'vitest';
import { fetchNodes } from './graphService';
import type { GetNodesParams } from '@/api/types';

global.fetch = vi.fn();

describe('graphService', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  describe('fetchNodes', () => {
    it('should call the correct API endpoint with provided parameters', async () => {
      const mockParams: GetNodesParams = {
        actionBlueprintId: 'testBlueprint',
        tenantId: 'testTenant',
      };

      const mockResponse = {
        nodes: [],
        edges: [],
        forms: [],
      };

      (global.fetch as vi.Mock).mockResolvedValueOnce({
        json: () => Promise.resolve(mockResponse),
      });

      const result = await fetchNodes(mockParams);

      expect(fetch).toHaveBeenCalledWith(
        'http://localhost:3000/api/v1/testTenant/actions/blueprints/testBlueprint/graph',
      );
      expect(result).toEqual(mockResponse);
    });

    it('should handle API errors gracefully', async () => {
      const mockParams: GetNodesParams = {
        actionBlueprintId: 'testBlueprint',
        tenantId: 'testTenant',
      };

      (global.fetch as vi.Mock).mockRejectedValueOnce(
        new Error('Network error'),
      );

      await expect(fetchNodes(mockParams)).rejects.toThrow();
    });
  });
});
