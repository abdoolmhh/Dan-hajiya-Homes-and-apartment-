
'use client';

import React, { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";

interface FilterRule {
  id: number;
  field: string;
  operator: string;
  value: string;
}

// Available filter options
const filterFields = [
    { value: "purchase_count", label: "Purchase Count" },
    { value: "total_spend", label: "Total Spend (NGN)" },
    { value: "last_interaction_days", label: "Days Since Last Interaction" },
    { value: "interest", label: "Stated Interest" },
    { value: "location_preference", label: "Location Preference" },
    { value: "tags", label: "Client Tag" },
];

const operators: Record<string, { value: string; label: string }[]> = {
    number: [
        { value: "=", label: "=" },
        { value: "!=", label: "!=" },
        { value: ">", label: ">" },
        { value: "<", label: "<" },
        { value: ">=", label: ">=" },
        { value: "<=", label: "<=" },
    ],
    string: [
        { value: "contains", label: "contains" },
        { value: "not_contains", label: "does not contain" },
        { value: "is", label: "is" },
        { value: "is_not", label: "is not" },
    ],
     interest: [ // Example specific options
        { value: "Residential", label: "Residential" },
        { value: "Commercial", label: "Commercial" },
        { value: "Investment", label: "Investment" },
    ],
     location: [
        { value: "Zone A", label: "Zone A" },
        { value: "Zone B", label: "Zone B" },
        { value: "Zone C", label: "Zone C" },
    ]
};

// Determine operator and input type based on field
const getFieldType = (fieldName: string): 'number' | 'string' | 'interest' | 'location' => {
    if (["purchase_count", "total_spend", "last_interaction_days"].includes(fieldName)) return 'number';
    if (fieldName === 'interest') return 'interest';
    if (fieldName === 'location_preference') return 'location';
    return 'string'; // Default for tags etc.
};


export default function ClientFilterBuilder() {
  const [rules, setRules] = useState<FilterRule[]>([
    { id: 1, field: "last_interaction_days", operator: ">", value: "90" } // Initial rule example
  ]);
  const [nextId, setNextId] = useState(2);

  const addRule = () => {
    setRules([...rules, { id: nextId, field: "", operator: "", value: "" }]);
    setNextId(nextId + 1);
  };

  const removeRule = (id: number) => {
    setRules(rules.filter(rule => rule.id !== id));
  };

  const updateRule = (id: number, key: keyof FilterRule, newValue: string) => {
    setRules(rules.map(rule => {
        if (rule.id === id) {
            const updatedRule = { ...rule, [key]: newValue };
             // Reset operator/value if field changes
            if (key === 'field') {
                updatedRule.operator = '';
                updatedRule.value = '';
            }
            return updatedRule;
        }
        return rule;
    }));
  };


  return (
    <Card className="border-dashed border-2 border-muted-foreground/50 p-4 bg-transparent shadow-none">
      <CardContent className="p-0 space-y-4">
        {rules.map((rule, index) => {
           const fieldType = getFieldType(rule.field);
           const availableOperators = operators[fieldType] || operators.string; // Default to string operators
           const showValueInput = !['interest', 'location'].includes(fieldType); // Use select for specific types

          return (
            <div key={rule.id} className="flex flex-col sm:flex-row items-center gap-2 p-2 border rounded bg-muted/20">
              {/* Field Selection */}
              <Select
                  value={rule.field}
                  onValueChange={(value) => updateRule(rule.id, 'field', value)}
              >
                <SelectTrigger className="flex-1 min-w-[150px]">
                  <SelectValue placeholder="Select Field" />
                </SelectTrigger>
                <SelectContent>
                  {filterFields.map(field => (
                    <SelectItem key={field.value} value={field.value}>{field.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

               {/* Operator Selection */}
              <Select
                  value={rule.operator}
                  onValueChange={(value) => updateRule(rule.id, 'operator', value)}
                  disabled={!rule.field}
              >
                <SelectTrigger className="w-full sm:w-[150px]">
                  <SelectValue placeholder="Operator" />
                </SelectTrigger>
                <SelectContent>
                  {availableOperators.map(op => (
                    <SelectItem key={op.value} value={op.value}>{op.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

                {/* Value Input/Select */}
               {showValueInput && (
                    <Input
                        type={fieldType === 'number' ? 'number' : 'text'}
                        placeholder="Value"
                        value={rule.value}
                        onChange={(e) => updateRule(rule.id, 'value', e.target.value)}
                        className="flex-1"
                        disabled={!rule.operator}
                    />
               )}
                {!showValueInput && rule.field && ( // Show Select for specific types
                    <Select
                        value={rule.value}
                        onValueChange={(value) => updateRule(rule.id, 'value', value)}
                         disabled={!rule.operator}
                    >
                        <SelectTrigger className="flex-1 min-w-[150px]">
                            <SelectValue placeholder={`Select ${rule.field.replace('_', ' ')}`} />
                        </SelectTrigger>
                        <SelectContent>
                            {(operators[fieldType] || []).map(option => (
                                <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                )}

              {/* Remove Rule Button */}
               {rules.length > 1 && (
                  <Button variant="ghost" size="icon" onClick={() => removeRule(rule.id)} className="text-destructive hover:text-destructive/80">
                    <FontAwesomeIcon icon={faTrash} className="h-4 w-4" />
                  </Button>
               )}
            </div>
          );
        })}

        {/* Add Rule Button */}
        <Button variant="outline" size="sm" onClick={addRule}>
          <FontAwesomeIcon icon={faPlus} className="mr-2 h-3 w-3"/> Add Condition (AND)
        </Button>

          {/* Add OR group functionality placeholder */}
         {/* <Button variant="link" size="sm">Add OR Group</Button> */}
      </CardContent>
    </Card>
  );
}
