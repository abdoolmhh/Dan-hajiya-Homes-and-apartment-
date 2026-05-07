
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhone, faEnvelope, faMapMarkerAlt, faPaperPlane } from '@fortawesome/free-solid-svg-icons';
import Image from 'next/image';

export default function ContactSection() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Mock submission
    console.log('Contact form submitted:', formData);
    await new Promise(resolve => setTimeout(resolve, 1000));
    toast({
      title: "Message Sent (Mock)",
      description: "Thank you for contacting us! We'll get back to you shortly.",
    });
    setFormData({ name: '', email: '', subject: '', message: '' });
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
            Get In Touch
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
            Have questions or ready to start your real estate journey? Contact us today!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Send Us a Message</CardTitle>
              <CardDescription>Fill out the form and our team will reach out to you.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input type="text" id="name" value={formData.name} onChange={handleChange} placeholder="Your Name" required />
                </div>
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input type="email" id="email" value={formData.email} onChange={handleChange} placeholder="your.email@example.com" required />
                </div>
                <div>
                  <Label htmlFor="subject">Subject</Label>
                  <Input type="text" id="subject" value={formData.subject} onChange={handleChange} placeholder="Inquiry Subject" required />
                </div>
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" value={formData.message} onChange={handleChange} placeholder="Your message..." rows={5} required />
                </div>
                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? 'Sending...' : (
                    <>
                      <FontAwesomeIcon icon={faPaperPlane} className="mr-2 h-4 w-4" /> Send Message
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-foreground">Contact Information</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <FontAwesomeIcon icon={faMapMarkerAlt} className="h-5 w-5 text-primary mt-1" />
                <div>
                  <h4 className="font-medium text-foreground">Our Office</h4>
                  <p className="text-sm text-muted-foreground">Suite B12, ABC Plaza, Wuse II, Abuja, Nigeria</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <FontAwesomeIcon icon={faPhone} className="h-5 w-5 text-primary mt-1" />
                <div>
                  <h4 className="font-medium text-foreground">Phone</h4>
                  <a href="tel:+2348012345678" className="text-sm text-muted-foreground hover:text-primary">+234 801 234 5678</a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <FontAwesomeIcon icon={faEnvelope} className="h-5 w-5 text-primary mt-1" />
                <div>
                  <h4 className="font-medium text-foreground">Email</h4>
                  <a href="mailto:info@danmamasmarthomes.org" className="text-sm text-muted-foreground hover:text-primary">info@danmamasmarthomes.org</a>
                </div>
              </div>
            </div>
            <div className="mt-6">
                <Image 
                    src="https://placehold.co/600x300.png?text=Map+Placeholder" 
                    alt="Map to Danmama Office" 
                    width={600} 
                    height={300} 
                    className="rounded-md shadow-md border"
                    data-ai-hint="office location map abuja"
                    data-image-id="contact-us-map"
                />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
