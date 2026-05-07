
'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFileLines, faArrowsUpDown, faTag, faMobileAlt, faDesktop, faSave, faTrash } from '@fortawesome/free-solid-svg-icons'; // Changed faWpforms to faFileLines
import { mockLeadForms, availableTagsForForms, budgetOptions, FormFieldItem } from '@/lib/mock-data';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useToast } from "@/hooks/use-toast";
import { Textarea } from '@/components/ui/textarea'; // For message field preview


// Sortable Item Component
function SortableField({ id, field }: { id: string; field: FormFieldItem; }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });
  const style = { transform: CSS.Transform.toString(transform), transition };

  return (
    <div ref={setNodeRef} style={style} {...attributes} className="flex items-center gap-2 p-3 border rounded-md bg-muted/50">
      <Button variant="ghost" size="icon" className="cursor-grab h-8 w-8" {...listeners} title="Drag to reorder">
        <FontAwesomeIcon icon={faArrowsUpDown} />
      </Button>
      <div className="flex-grow">
        <Label htmlFor={`field-${field.id}`} className="font-medium">{field.label} {field.required && "*"}</Label>
        <Input id={`field-${field.id}`} type={field.type === 'textarea' ? 'text' : field.type} placeholder={field.placeholder || ''} disabled className="mt-1 text-sm" />
      </div>
    </div>
  );
}

export default function LeadFormEditorPage() {
  const [selectedFormId, setSelectedFormId] = useState<string>(mockLeadForms[0]?.id || '');
  const [currentFields, setCurrentFields] = useState<FormFieldItem[]>([]);
  const [currentAssignedTags, setCurrentAssignedTags] = useState<string[]>([]);
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('desktop');
  const { toast } = useToast();

  useEffect(() => {
    const formToEdit = mockLeadForms.find(form => form.id === selectedFormId);
    if (formToEdit) {
      setCurrentFields(formToEdit.fields);
      setCurrentAssignedTags(formToEdit.assignedTags);
    } else if (mockLeadForms.length > 0) {
      // Fallback to first form if selectedId becomes invalid
      setSelectedFormId(mockLeadForms[0].id);
    }
  }, [selectedFormId]);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (active.id !== over?.id) {
      setCurrentFields((items) => {
        const oldIndex = items.findIndex(item => item.id === active.id);
        const newIndex = items.findIndex(item => item.id === over!.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  }

  const toggleTag = (tag: string) => {
    setCurrentAssignedTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);
  };

  const handleSaveChanges = () => {
    // Mock save action
    console.log("Saving form configuration (mock):", { formId: selectedFormId, fields: currentFields, tags: currentAssignedTags });
    toast({
      title: "Configuration Saved (Mock)",
      description: `Changes to form "${mockLeadForms.find(f=>f.id === selectedFormId)?.name}" have been saved.`,
    });
  };
  
  const selectedForm = mockLeadForms.find(f=>f.id===selectedFormId);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div>
            <CardTitle className="flex items-center gap-2"><FontAwesomeIcon icon={faFileLines} /> Lead Form Editor</CardTitle> {/* Changed icon */}
            <CardDescription>Customize lead capture forms. Select a form type, reorder fields, and assign tags.</CardDescription>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Select value={selectedFormId} onValueChange={setSelectedFormId}>
              <SelectTrigger className="min-w-[200px]"><SelectValue placeholder="Select Form to Edit" /></SelectTrigger>
              <SelectContent>
                {mockLeadForms.map(form => <SelectItem key={form.id} value={form.id}>{form.name}</SelectItem>)}
              </SelectContent>
            </Select>
            <Button size="icon" variant={previewMode === 'desktop' ? 'secondary' : 'outline'} onClick={() => setPreviewMode('desktop')} title="Desktop Preview">
              <FontAwesomeIcon icon={faDesktop} />
            </Button>
            <Button size="icon" variant={previewMode === 'mobile' ? 'secondary' : 'outline'} onClick={() => setPreviewMode('mobile')} title="Mobile Preview">
              <FontAwesomeIcon icon={faMobileAlt} />
            </Button>
          </div>
        </CardHeader>
        {selectedForm ? (
        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Form Fields Configuration */}
          <div className="md:col-span-1 space-y-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Form Fields (Reorder)</CardTitle>
                <CardDescription className="text-xs">Drag fields to change their order for "{selectedForm.name}".</CardDescription>
              </CardHeader>
              <CardContent>
                <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                  <SortableContext items={currentFields.map(f => f.id)} strategy={verticalListSortingStrategy}>
                    <div className="space-y-2">
                      {currentFields.map(field => <SortableField key={field.id} id={field.id} field={field} />)}
                    </div>
                  </SortableContext>
                </DndContext>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-1"><FontAwesomeIcon icon={faTag}/> Auto-assign Tags</CardTitle>
                <CardDescription className="text-xs">Select tags to automatically assign to leads from "{selectedForm.name}".</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2 max-h-48 overflow-y-auto">
                {availableTagsForForms.map(tag => (
                  <div key={tag} className="flex items-center space-x-2">
                    <Checkbox id={`tag-${tag}`} checked={currentAssignedTags.includes(tag)} onCheckedChange={() => toggleTag(tag)} />
                    <Label htmlFor={`tag-${tag}`} className="text-sm font-normal">{tag}</Label>
                  </div>
                ))}
              </CardContent>
            </Card>
            <Button className="w-full" onClick={handleSaveChanges}><FontAwesomeIcon icon={faSave} className="mr-2"/> Save Configuration (Mock)</Button>
          </div>

          {/* Form Preview */}
          <div className="md:col-span-2">
            <Card className="sticky top-20"> {/* Added sticky for better UX on scroll */}
              <CardHeader>
                <CardTitle className="text-lg">Preview: {selectedForm.name}</CardTitle>
                <CardDescription>This is how your form will appear ({previewMode} view).</CardDescription>
              </CardHeader>
              <CardContent className={`p-4 border rounded-lg shadow-inner bg-background transition-all duration-300 ${previewMode === 'mobile' ? 'max-w-sm mx-auto' : ''}`}>
                <div className="space-y-4">
                  {currentFields.map(field => (
                    <div key={`preview-${field.id}`} className="space-y-1">
                      <Label htmlFor={`preview-${field.id}`}>{field.label}{field.required && <span className="text-destructive ml-1">*</span>}</Label>
                      {field.type === 'textarea' ? (
                        <Textarea id={`preview-${field.id}`} placeholder={field.placeholder || ''} rows={3} />
                      ) : field.type === 'select' && field.options ? (
                        <Select>
                            <SelectTrigger id={`preview-${field.id}`}><SelectValue placeholder={field.placeholder || `Select ${field.label}`} /></SelectTrigger>
                            <SelectContent>
                                {field.options.map(opt => <SelectItem key={opt} value={opt}>{opt}</SelectItem>)}
                            </SelectContent>
                        </Select>
                      ) : (
                        <Input id={`preview-${field.id}`} type={field.type} placeholder={field.placeholder || ''} />
                      )}
                    </div>
                  ))}
                  <Button type="button" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    Submit Inquiry (Preview)
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </CardContent>
         ) : (
          <CardContent><p className="text-muted-foreground text-center py-8">Select a form type to begin editing.</p></CardContent>
        )}
      </Card>
    </div>
  );
}
