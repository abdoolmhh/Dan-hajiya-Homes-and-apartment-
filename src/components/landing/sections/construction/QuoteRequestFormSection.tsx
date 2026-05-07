
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from '@/hooks/use-toast';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaperPlane, faFileUpload } from '@fortawesome/free-solid-svg-icons';
import { constructionWorkTypes } from '@/lib/mock-data';

export default function QuoteRequestFormSection() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: '', phone: '', projectLocation: '', workType: '', notes: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fileName, setFileName] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSelectChange = (value: string) => {
    setFormData({ ...formData, workType: value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    } else {
      setFileName('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    console.log('Quote request submitted (mock):', {...formData, drawingFileName: fileName});
    await new Promise(resolve => setTimeout(resolve, 1000));
    toast({
      title: "Quote Request Sent (Mock)",
      description: "Thank you! Our team will review your request and contact you soon.",
    });
    setFormData({ name: '', phone: '', projectLocation: '', workType: '', notes: '' });
    setFileName('');
    setIsSubmitting(false);
  };

  return (
    <section id="quote-request-form" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <Card className="max-w-2xl mx-auto shadow-xl border border-border bg-card">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl md:text-3xl text-card-foreground">Request a Construction Quote</CardTitle>
            <CardDescription>Tell us about your project, and we'll provide a detailed estimate.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name" className="font-medium">Full Name *</Label>
                <Input type="text" id="name" value={formData.name} onChange={handleChange} placeholder="Your Full Name" required className="mt-1"/>
              </div>
              <div>
                <Label htmlFor="phone" className="font-medium">Phone Number *</Label>
                <Input type="tel" id="phone" value={formData.phone} onChange={handleChange} placeholder="Your Phone Number" required className="mt-1"/>
              </div>
              <div>
                <Label htmlFor="projectLocation" className="font-medium">Project Location *</Label>
                <Input type="text" id="projectLocation" value={formData.projectLocation} onChange={handleChange} placeholder="e.g., Asokoro, Abuja" required className="mt-1"/>
              </div>
              <div>
                <Label htmlFor="workType" className="font-medium">Type of Work *</Label>
                <Select value={formData.workType} onValueChange={handleSelectChange} required>
                  <SelectTrigger id="workType" className="mt-1">
                    <SelectValue placeholder="Select type of construction work" />
                  </SelectTrigger>
                  <SelectContent>
                    {constructionWorkTypes.map(type => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="drawing" className="font-medium">Upload Drawing (Optional)</Label>
                <div className="mt-1 flex items-center">
                  <Button type="button" variant="outline" onClick={() => document.getElementById('drawing-upload')?.click()} className="relative">
                    <FontAwesomeIcon icon={faFileUpload} className="mr-2 h-4 w-4" />
                    Choose File
                  </Button>
                  <Input id="drawing-upload" type="file" onChange={handleFileChange} className="hidden" accept=".pdf,.jpg,.jpeg,.png,.dwg"/>
                  {fileName && <span className="ml-3 text-sm text-muted-foreground truncate">{fileName}</span>}
                </div>
              </div>
              <div>
                <Label htmlFor="notes" className="font-medium">Notes / Description</Label>
                <Textarea id="notes" value={formData.notes} onChange={handleChange} placeholder="Provide any additional details about your project..." rows={4} className="mt-1"/>
              </div>
              <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90 text-base py-3" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : (
                  <>
                    <FontAwesomeIcon icon={faPaperPlane} className="mr-2 h-4 w-4" /> Request Estimate
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
    