
'use client';

import React, { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCode } from "@fortawesome/free-solid-svg-icons"; // Icon for merge tags

// Basic WYSIWYG placeholder - in reality, use a library like TipTap, Quill, or Draft.js
const WYSIWYGEditor = ({ value, onChange }: { value: string, onChange: (value: string) => void }) => {
  return (
    <Textarea
      placeholder="Start writing your email content here... Use merge tags like {{Client Name}} or {{Plot Price}}."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="min-h-[250px] border border-muted-foreground/30 focus:border-primary"
    />
  );
};

// Mock merge tags
const mergeTags = [
    "{{Client Name}}",
    "{{Agent Name}}",
    "{{Plot ID}}",
    "{{Plot Price}}",
    "{{Last Interaction Date}}",
];

export default function EmailComposer() {
  const [subject, setSubject] = useState('');
  const [emailBody, setEmailBody] = useState('');

  const insertMergeTag = (tag: string) => {
      // Basic insertion - real editor would handle cursor position
     setEmailBody(prev => prev + tag);
  };


  return (
    <Card className="border-dashed border-2 border-muted-foreground/50 p-4 bg-transparent shadow-none">
      <CardContent className="p-0 space-y-4">
        {/* Subject Line */}
        <div>
          <Label htmlFor="subject" className="font-semibold">Email Subject</Label>
          <Input
            id="subject"
            placeholder="Enter email subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />
        </div>

        {/* Merge Tags Helper */}
         <div>
             <Label className="font-semibold text-sm flex items-center gap-1 mb-1">
                  <FontAwesomeIcon icon={faCode} className="w-3 h-3"/> Merge Tags
             </Label>
             <div className="flex flex-wrap gap-1">
                 {mergeTags.map(tag => (
                     <Button
                        key={tag}
                        variant="outline"
                        size="xs" // Needs custom size variant in Button component
                        className="text-xs h-6 px-2"
                        onClick={() => insertMergeTag(tag)}
                     >
                        {tag}
                    </Button>
                 ))}
             </div>
         </div>

        {/* WYSIWYG Editor Area */}
        <div>
          <Label className="font-semibold">Email Body</Label>
           {/* Replace with actual WYSIWYG component */}
           <WYSIWYGEditor value={emailBody} onChange={setEmailBody} />
        </div>

         {/* Preview Placeholder */}
         <div className="mt-4 p-4 border rounded bg-muted/20">
             <h4 className="font-semibold text-sm mb-2">Live Preview (Basic)</h4>
             <p className="text-xs text-muted-foreground mb-1">Subject: {subject || "[Subject]"}</p>
             <div className="prose prose-sm dark:prose-invert max-w-none text-xs border p-2 rounded h-24 overflow-y-auto">
                 {/* Very basic preview - replace placeholders */}
                 {emailBody.replace(/{{(.*?)}}/g, (_, tag) => `<span class="italic text-primary/80">[${tag.trim()}]</span>`)
                    .split('\n').map((line, i) => <p key={i} dangerouslySetInnerHTML={{ __html: line || '<br/>' }} />) // Handle newlines and basic HTML preview
                  || <p className="italic text-muted-foreground">[Email body appears here]</p>}
             </div>
         </div>

      </CardContent>
    </Card>
  );
}

// Note: Requires adding 'xs' size variant to Button component in components/ui/button.tsx
// Example variant addition:
// size: {
//   default: "h-10 px-4 py-2",
//   sm: "h-9 rounded-md px-3",
//   xs: "h-6 rounded px-2", // Added xs
//   lg: "h-11 rounded-md px-8",
//   icon: "h-10 w-10",
// },

// Note: Basic preview uses dangerouslySetInnerHTML for simplicity.
// A production app should sanitize HTML or use a safer rendering method.
// Prose styles require @tailwindcss/typography plugin: npm install -D @tailwindcss/typography
// Add `require('@tailwindcss/typography')` to plugins in tailwind.config.ts
