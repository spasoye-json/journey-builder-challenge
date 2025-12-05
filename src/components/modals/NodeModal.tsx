import { useCallback, useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Trash2, Database } from 'lucide-react';
import type { Node } from '@xyflow/react';
import { useAppStore } from '@/stores/appStore';
import { SelectFieldModal } from '@/components/modals/SelectFieldModal';

interface NodeDialogProps {
  node: Node;
  onClose: () => void;
}

export function NodeModal({ node, onClose }: NodeDialogProps) {
  const { data, id } = node;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [fieldToMap, setFieldToMap] = useState<string | null>(null);
  const { removeFieldMapping } = useAppStore();

  const handleMapField = (fieldName: string) => {
    setFieldToMap(fieldName);
    setIsModalOpen(true);
  };

  const handleRemoveMapping = useCallback(
    (fieldName: string) => {
      removeFieldMapping(id, fieldName);
    },
    [id, removeFieldMapping],
  );

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="min-w-2xl">
        <DialogHeader>
          <DialogTitle>Prefill {data.label}</DialogTitle>
          <DialogDescription>Prefill fields for this form </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <h3 className="text-lg font-medium">Form Fields</h3>
          <div className="space-y-2">
            {data.formFields.map((field) => {
              const isMapped = data.input_mapping && data.input_mapping[field];

              return (
                <div
                  key={field}
                  className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50"
                >
                  <span className="font-mono text-sm">{field}</span>

                  {isMapped ? (
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs">
                        {isMapped.source}.{isMapped.label}
                      </Badge>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleRemoveMapping(field)}
                        className="h-7 w-7 p-0"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ) : (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleMapField(field)}
                    >
                      <Database className="h-4 w-4 mr-1" />
                      Map Field
                    </Button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>

      {fieldToMap && (
        <SelectFieldModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          node={node}
          field={fieldToMap}
        />
      )}
    </Dialog>
  );
}
