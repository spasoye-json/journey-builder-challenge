import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import type { DependencyData, FieldMapping } from '@/api/types';
import { toast } from 'sonner';
import { useAppStore } from '@/stores/appStore';

interface FieldMappingModalProps {
  isOpen: boolean;
  onClose: () => void;
  nodeData: {
    nodeId: string;
    fieldName: string;
  };
  dependencyData: DependencyData;
}

export function FieldMappingModal({
  isOpen,
  onClose,
  nodeData,
  dependencyData,
}: FieldMappingModalProps) {
  const [selectedMapping, setSelectedMapping] = useState<FieldMapping | null>(
    null,
  );
  const { updateFieldMapping } = useAppStore();

  const handleSave = () => {
    if (selectedMapping) {
      updateFieldMapping(nodeData.nodeId, nodeData.fieldName, selectedMapping);
      toast.success(`Field "${nodeData.fieldName}" mapped successfully`);
      onClose();
      setSelectedMapping(null);
    } else {
      toast.error('Please select a field to map');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Map Field: {nodeData.fieldName}</DialogTitle>
          <DialogDescription>
            Select a field from dependencies to map to "{nodeData.fieldName}"
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 max-h-96 overflow-y-auto">
          <Accordion type="single" collapsible className="w-full">
            {dependencyData.directDependencies.length > 0 && (
              <AccordionItem value="direct">
                <AccordionTrigger>Direct Dependencies</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2">
                    {dependencyData.directDependencies.map((dep) => (
                      <div key={dep.nodeId} className="ml-4">
                        <h4 className="font-medium">{dep.nodeName}</h4>
                        <div className="grid grid-cols-1 gap-1 mt-2">
                          {dep.formFields.map((field) => (
                            <button
                              key={`${dep.nodeId}.${field}`}
                              className={`p-2 text-left rounded border text-sm ${
                                selectedMapping?.value ===
                                `${dep.nodeId}.${field}`
                                  ? 'bg-blue-100 border-blue-500'
                                  : 'hover:bg-gray-50 border-gray-200'
                              }`}
                              onClick={() =>
                                setSelectedMapping({
                                  label: field,
                                  value: `${dep.nodeId}.${field}`,
                                  source: dep.nodeName,
                                })
                              }
                            >
                              {field}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            )}

            {dependencyData.transitiveDependencies.length > 0 && (
              <AccordionItem value="transitive">
                <AccordionTrigger>Transitive Dependencies</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2">
                    {dependencyData.transitiveDependencies.map((dep) => (
                      <div key={dep.nodeId} className="ml-4">
                        <h4 className="font-medium">{dep.nodeName}</h4>
                        <div className="grid grid-cols-1 gap-1 mt-2">
                          {dep.formFields.map((field) => (
                            <button
                              key={`${dep.nodeId}.${field}`}
                              className={`p-2 text-left rounded border text-sm ${
                                selectedMapping?.value ===
                                `${dep.nodeId}.${field}`
                                  ? 'bg-blue-100 border-blue-500'
                                  : 'hover:bg-gray-50 border-gray-200'
                              }`}
                              onClick={() =>
                                setSelectedMapping({
                                  label: field,
                                  value: `${dep.nodeId}.${field}`,
                                  source: dep.nodeName,
                                })
                              }
                            >
                              {field}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            )}
          </Accordion>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => {
              onClose();
              setSelectedMapping(null);
            }}
          >
            Cancel
          </Button>
          <Button onClick={handleSave}>Save Mapping</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
