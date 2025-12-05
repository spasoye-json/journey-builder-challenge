import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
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
import type { Node } from '@xyflow/react';
import { getDataSections, type DataOption } from '@/utils';
import { toast } from 'sonner';
import { useAppStore } from '@/stores/appStore';
import type { DependencyData } from '@/api/types';

interface SelectFieldModalProps {
  isOpen: boolean;
  onClose: () => void;
  node: Node;
  field: string;
}

export function SelectFieldModal({
  isOpen,
  onClose,
  node,
  field,
}: SelectFieldModalProps) {
  const [selectedOption, setSelectedOption] = useState<DataOption | null>(null);
  const { updateFieldMapping } = useAppStore();

  const dependencyData = (node.data as { dependencyData: DependencyData })
    .dependencyData;
  const dataSections = getDataSections(dependencyData);

  const handleSave = () => {
    if (selectedOption) {
      updateFieldMapping(node.id, field, selectedOption);
      toast.success(`Field "${field}" mapped successfully`);
      onClose();
      setSelectedOption(null);
    } else {
      toast.error('Please select a field to map');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="min-w-2xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle>Select data element to map</DialogTitle>
        </DialogHeader>

        <div className="overflow-y-auto overflow-x-hidden">
          <Accordion type="single" collapsible className="w-full">
            {dataSections.map((dataItem, index) => (
              <AccordionItem value={`section-${index}`} key={index}>
                <AccordionTrigger>{dataItem.title}</AccordionTrigger>
                <AccordionContent className="overflow-x-hidden">
                  <div className="space-y-2 overflow-y-auto">
                    {dataItem.options.map((option, optionIndex) => (
                      <button
                        key={optionIndex}
                        className={`w-full text-left p-2 rounded border text-sm ${
                          selectedOption?.value === option.value
                            ? 'bg-blue-100 border-blue-500'
                            : 'hover:bg-gray-50 border-gray-200'
                        }`}
                        onClick={() => setSelectedOption(option)}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => {
              onClose();
              setSelectedOption(null);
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
