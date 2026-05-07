
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaperPlane, faUsers, faCalendarAlt, faEye } from '@fortawesome/free-solid-svg-icons';
import { useToast } from "@/hooks/use-toast";

// Mock segments for dropdown
const mockSegments = [
  { id: 'seg1', name: 'All VIP Clients' },
  { id: 'seg2', name: 'Diaspora Investors (Katampe)' },
  { id: 'seg3', name: 'Orozo Leads (₦10M–₦20M Budget)' },
  { id: 'seg4', name: 'Inactive Prospects (>90 days)' },
];

const scheduleOptions = [
  { id: 'now', name: 'Send Now' },
  { id: 'tomorrow', name: 'Send Tomorrow (9 AM)' },
  { id: 'custom', name: 'Set Custom Time' },
];

export default function SendCampaignPage() {
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [selectedSegmentId, setSelectedSegmentId] = useState('');
  const [scheduleOption, setScheduleOption] = useState('now');
  const [customDateTime, setCustomDateTime] = useState('');
  const [ctaButtonText, setCtaButtonText] = useState('Learn More');
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    if (!subject || !message || !selectedSegmentId) {
      toast({ title: "Error", description: "Subject, Message, and Segment are required.", variant: "destructive" });
      setIsLoading(false);
      return;
    }

    // Mock sending campaign
    console.log("Sending campaign (mock):", { subject, message, selectedSegmentId, scheduleOption, customDateTime, ctaButtonText });
    setTimeout(() => {
      toast({ title: "Campaign Sent (Mock)", description: `Email campaign "${subject}" has been scheduled/sent.` });
      // Reset form
      setSubject('');
      setMessage('');
      setSelectedSegmentId('');
      setScheduleOption('now');
      setCustomDateTime('');
      setCtaButtonText('Learn More');
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><FontAwesomeIcon icon={faPaperPlane} /> Send Email Campaign</CardTitle>
          <CardDescription>Create and send targeted email messages to your client segments.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Email Configuration */}
            <div className="md:col-span-2 space-y-4">
              <div>
                <Label htmlFor="subject">Subject Line *</Label>
                <Input id="subject" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Your engaging email subject" required />
              </div>
              <div>
                <Label htmlFor="message">Message Body *</Label>
                <Textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your email content here... Plain text or simple rich text (mock)."
                  rows={10}
                  required
                />
                <p className="text-xs text-muted-foreground mt-1">Simple text only for this mock. Merge tags like {'{{ClientName}}'} or {'{{Plot Price}}'} are not functional here.</p>
              </div>
              <div>
                <Label htmlFor="ctaButtonText">CTA Button Text</Label>
                <Input id="ctaButtonText" value={ctaButtonText} onChange={(e) => setCtaButtonText(e.target.value)} placeholder="e.g., Book a Tour" />
              </div>
            </div>

            {/* Targeting & Scheduling & Preview */}
            <div className="md:col-span-1 space-y-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-1"><FontAwesomeIcon icon={faUsers}/> Target Segment *</CardTitle>
                </CardHeader>
                <CardContent>
                  <Select value={selectedSegmentId} onValueChange={setSelectedSegmentId} required>
                    <SelectTrigger><SelectValue placeholder="Select client segment" /></SelectTrigger>
                    <SelectContent>
                      {mockSegments.map(seg => <SelectItem key={seg.id} value={seg.id}>{seg.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-1"><FontAwesomeIcon icon={faCalendarAlt}/> Schedule Send</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Select value={scheduleOption} onValueChange={setScheduleOption}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {scheduleOptions.map(opt => <SelectItem key={opt.id} value={opt.id}>{opt.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  {scheduleOption === 'custom' && (
                    <Input type="datetime-local" value={customDateTime} onChange={(e) => setCustomDateTime(e.target.value)} />
                  )}
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center gap-1"><FontAwesomeIcon icon={faEye}/> CTA Preview</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                    <Button type="button" variant="default" className="bg-primary text-primary-foreground hover:bg-primary/90">
                        {ctaButtonText || "Call to Action"}
                    </Button>
                </CardContent>
              </Card>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Sending..." : "Send Campaign (Mock)"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
