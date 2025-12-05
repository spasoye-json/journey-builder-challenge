import { describe, it, expect } from 'vitest';
import { formatFieldLabel, getDataSections } from './utils';
import type { DependencyData, DependencyForm } from './api/types';

describe('utils', () => {
  describe('formatFieldLabel', () => {
    it('should format snake_case to Title Case', () => {
      expect(formatFieldLabel('test_field')).toBe('Test Field');
      expect(formatFieldLabel('another_test_field')).toBe('Another Test Field');
    });

    it('should format a single word correctly', () => {
      expect(formatFieldLabel('field')).toBe('Field');
    });

    it('should handle already capitalized strings', () => {
      expect(formatFieldLabel('Test_Field')).toBe('Test Field');
    });
  });

  describe('getDataSections', () => {
    it('should return sections with global data', () => {
      const mockDependencyData: DependencyData = {
        directDependencies: [],
        transitiveDependencies: [],
      };

      const sections = getDataSections(mockDependencyData);

      expect(sections).toHaveLength(2);
      expect(sections[0].title).toBe('Action Properties');
      expect(sections[0].type).toBe('global');
      expect(sections[1].title).toBe('Client Organization Properties');
      expect(sections[1].type).toBe('global');
    });

    it('should include direct dependencies', () => {
      const mockDirectDependency: DependencyForm = {
        nodeId: 'node1',
        nodeName: 'Test Node',
        formId: 'form1',
        formFields: ['field1', 'field2'],
      };

      const mockDependencyData: DependencyData = {
        directDependencies: [mockDirectDependency],
        transitiveDependencies: [],
      };

      const sections = getDataSections(mockDependencyData);

      expect(sections).toHaveLength(3);
      const directSection = sections.find((s) => s.title === 'Test Node');
      expect(directSection).toBeDefined();
      expect(directSection?.type).toBe('direct');
      expect(directSection?.options).toHaveLength(2);
    });

    it('should include transitive dependencies', () => {
      const mockTransitiveDependency: DependencyForm = {
        nodeId: 'node2',
        nodeName: 'Transitive Node',
        formId: 'form2',
        formFields: ['transField1'],
      };

      const mockDependencyData: DependencyData = {
        directDependencies: [],
        transitiveDependencies: [mockTransitiveDependency],
      };

      const sections = getDataSections(mockDependencyData);

      expect(sections).toHaveLength(3);
      const transitiveSection = sections.find(
        (s) => s.title === 'Transitive Node',
      );
      expect(transitiveSection).toBeDefined();
      expect(transitiveSection?.type).toBe('transitive');
      expect(transitiveSection?.options).toHaveLength(1);
    });

    it('should properly format the options with correct values and sources', () => {
      const mockDirectDependency: DependencyForm = {
        nodeId: 'node1',
        nodeName: 'Test Node',
        formId: 'form1',
        formFields: ['user_name', 'email_address'],
      };

      const mockDependencyData: DependencyData = {
        directDependencies: [mockDirectDependency],
        transitiveDependencies: [],
      };

      const sections = getDataSections(mockDependencyData);

      const directSection = sections.find((s) => s.title === 'Test Node');
      expect(directSection?.options[0]).toEqual({
        label: 'user_name',
        value: 'node1.user_name',
        source: 'Test Node',
      });

      expect(directSection?.options[1]).toEqual({
        label: 'email_address',
        value: 'node1.email_address',
        source: 'Test Node',
      });
    });
  });
});
