'use client'; // Add 'use client' for useState and event handlers

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlusCircle, faEdit, faTrashAlt, faImage, faNewspaper, faCalendarDays } from '@fortawesome/free-solid-svg-icons'; // Use faTrashAlt, faCalendarDays
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CalendarShadcn as Calendar } from "@/components/ui/calendar-shadcn"; // Use renamed ShadCN Calendar
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import React from "react";


// Mock Data
const mockPosts = [
  { id: 'post_1', title: "First Blog Post", status: "Published", date: "2024-07-15" },
  { id: 'post_2', title: "Market Trends Q3", status: "Draft", date: "2024-08-01" },
];
const mockPromotions = [
   { id: 'promo_1', name: "Summer Sale Banner", type: "Banner", active: true, imageUrl: "https://picsum.photos/300/100?random=1" , dataAiHint: "summer sale banner" },
   { id: 'promo_2', name: "New Listing Image", type: "Image", active: false, imageUrl: "https://picsum.photos/300/100?random=2", dataAiHint: "new house listing" },
];

export default function ContentManagementPage() {
   const [date, setDate] = React.useState<Date | undefined>(undefined); // State for calendar

  // Add state and functions for WYSIWYG, forms, uploads etc.

  return (
    <Tabs defaultValue="blog" className="space-y-6">
      <Card>
         <CardHeader>
           <div className="flex items-center justify-between">
              <div>
                <CardTitle>Content Management</CardTitle>
                <CardDescription>Manage blog posts and promotional materials.</CardDescription>
              </div>
              <TabsList>
                <TabsTrigger value="blog"><FontAwesomeIcon icon={faNewspaper} className="mr-2 h-4 w-4"/> Blog Manager</TabsTrigger>
                <TabsTrigger value="promotions"><FontAwesomeIcon icon={faImage} className="mr-2 h-4 w-4"/> Promotions</TabsTrigger>
             </TabsList>
           </div>
         </CardHeader>
      </Card>

      <TabsContent value="blog">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
             <CardTitle>Blog Posts</CardTitle>
            <Button><FontAwesomeIcon icon={faPlusCircle} className="mr-2 h-4 w-4" /> New Post</Button>
          </CardHeader>
          <CardContent>
             <div className="space-y-4">
                {mockPosts.map(post => (
                    <div key={post.id} className="flex items-center justify-between p-4 border rounded-md">
                       <div>
                           <h3 className="font-medium">{post.title}</h3>
                           <p className="text-sm text-muted-foreground">Status: {post.status} | Date: {post.date}</p>
                        </div>
                        <div className="flex gap-2">
                            <Button variant="ghost" size="icon"><FontAwesomeIcon icon={faEdit} className="h-4 w-4" /></Button>
                            <Button variant="ghost" size="icon" className="text-destructive"><FontAwesomeIcon icon={faTrashAlt} className="h-4 w-4" /></Button>
                        </div>
                    </div>
                ))}
            </div>

             <div className="mt-6 p-4 border rounded-md bg-muted/20">
                 <h3 className="font-medium mb-2">WYSIWYG Editor (Placeholder)</h3>
                 <div className="space-y-2">
                    <Label htmlFor="post-title">Post Title</Label>
                    <Input id="post-title" placeholder="Enter post title"/>
                    <Label htmlFor="post-content">Content</Label>
                    <Textarea placeholder="Start writing your blog post here..." className="min-h-[200px]" id="post-content"/>
                    <div className="flex items-center justify-between pt-2">
                       <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant={"outline"}
                              className={cn(
                                "w-[280px] justify-start text-left font-normal",
                                !date && "text-muted-foreground"
                              )}
                            >
                               <FontAwesomeIcon icon={faCalendarDays} className="mr-2 h-4 w-4" />
                              {date ? format(date, "PPP") : <span>Pick publish date</span>}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0">
                            <Calendar
                              mode="single"
                              selected={date}
                              onSelect={setDate}
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                      <Button>Save Draft</Button>
                      <Button variant="default">Publish</Button>
                    </div>
                 </div>
             </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="promotions">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
             <CardTitle>Promotions</CardTitle>
             <Button><FontAwesomeIcon icon={faPlusCircle} className="mr-2 h-4 w-4" /> Upload Promotion</Button>
          </CardHeader>
          <CardContent>
             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {mockPromotions.map(promo => (
                    <Card key={promo.id} className="overflow-hidden">
                       <img src={promo.imageUrl} alt={promo.name} className="w-full h-32 object-cover" data-ai-hint={promo.dataAiHint} />
                        <div className="p-4">
                           <h4 className="font-medium text-sm truncate">{promo.name}</h4>
                           <p className="text-xs text-muted-foreground">Type: {promo.type}</p>
                           <p className="text-xs text-muted-foreground">Status: {promo.active ? "Active" : "Inactive"}</p>
                            <div className="flex gap-2 mt-2">
                                <Button variant="ghost" size="icon" className="h-7 w-7"><FontAwesomeIcon icon={faEdit} className="h-4 w-4" /></Button>
                                <Button variant="ghost" size="icon" className="text-destructive h-7 w-7"><FontAwesomeIcon icon={faTrashAlt} className="h-4 w-4" /></Button>
                            </div>
                        </div>
                    </Card>
                ))}
             </div>
               <div className="mt-6 p-4 border rounded-md bg-muted/20">
                 <h3 className="font-medium mb-2">Upload Promotion (Placeholder)</h3>
                 <div className="space-y-2">
                    <Label htmlFor="promo-name">Promotion Name</Label>
                    <Input id="promo-name" placeholder="e.g., Summer Sale"/>
                    <Label htmlFor="promo-file">File (Banner/Image)</Label>
                    <Input id="promo-file" type="file" />
                    <Button className="mt-2">Upload</Button>
                 </div>
             </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
