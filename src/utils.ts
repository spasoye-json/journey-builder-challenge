import { type DependencyData, type FieldMapping } from './api/types';

export interface GlobalData {
  actionProperties: {
    name: string;
    category: string;
    tenant_id: string;
  };
  clientOrganizationProperties: {
    organization_name: string;
    organization_email: string;
    primary_contact: string;
  };
}

export interface DataSection {
  title: string;
  type: DataSectionType;
  options: DataOption[];
}

export const DataSectionType = {
  GLOBAL: 'global',
  DIRECT: 'direct',
  TRANSITIVE: 'transitive',
} as const;

export type DataSectionType =
  (typeof DataSectionType)[keyof typeof DataSectionType];

export type DataOption = FieldMapping;

const globalData: GlobalData = {
  actionProperties: {
    name: 'action 1',
    category: 'cats',
    tenant_id: 'tenant12',
  },
  clientOrganizationProperties: {
    organization_name: 'MG org',
    organization_email: 'mgorg@gmail.com',
    primary_contact: 'Mladen Gajic',
  },
};

export const formatFieldLabel = (key: string): string => {
  return key
    .split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

export const getDataSections = (
  dependencyData: DependencyData,
): DataSection[] => {
  const sections: DataSection[] = [];

  sections.push({
    title: 'Action Properties',
    type: DataSectionType.GLOBAL,
    options: Object.keys(globalData.actionProperties).map((key) => ({
      label: formatFieldLabel(key),
      value: `action.${key}`,
      source: 'Action Properties',
    })),
  });

  sections.push({
    title: 'Client Organization Properties',
    type: DataSectionType.GLOBAL,
    options: Object.keys(globalData.clientOrganizationProperties).map(
      (key) => ({
        label: formatFieldLabel(key),
        value: `organization.${key}`,
        source: 'Client Organization Properties',
      }),
    ),
  });

  if (dependencyData.directDependencies.length > 0) {
    dependencyData.directDependencies.forEach((form) => {
      sections.push({
        title: form.nodeName,
        type: DataSectionType.DIRECT,
        options: form.formFields.map((field) => ({
          label: field,
          value: `${form.nodeId}.${field}`,
          source: form.nodeName,
        })),
      });
    });
  }

  if (dependencyData.transitiveDependencies.length > 0) {
    dependencyData.transitiveDependencies.forEach((form) => {
      sections.push({
        title: form.nodeName,
        type: DataSectionType.TRANSITIVE,
        options: form.formFields.map((field) => ({
          label: field,
          value: `${form.nodeId}.${field}`,
          source: form.nodeName,
        })),
      });
    });
  }

  return sections;
};
