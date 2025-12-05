import type { GetNodesParams } from './types';

export async function fetchNodes(params: GetNodesParams) {
  const { actionBlueprintId, tenantId } = params;

  const response = await fetch(
    `http://localhost:3000/api/v1/${tenantId}/actions/blueprints/${actionBlueprintId}/graph`,
  );

  return await response.json();
}
