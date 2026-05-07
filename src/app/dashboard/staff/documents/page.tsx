'use client';

import React, { useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilePdf, faFileWord, faDownload, faUpload, faSearch, faFileCirclePlus, faFileAlt } from "@fortawesome/free-solid-svg-icons"; // Added faFileAlt
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from '@/components/ui/label';

// Mock document data
interface Document {
    id: string;
    name: string;
    type: 'Template' | 'Uploaded';
    fileType: 'pdf' | 'word' | 'image' | 'other';
    category: 'Deed' | 'Contract' | 'Client File' | 'Other';
    dateAdded: string;
    mockLink: string; // Link to mock file for download
}

const mockDocumentsData: Document[] = [
    { id: 'doc1', name: 'Deed of Assignment Template', type: 'Template', fileType: 'word', category: 'Deed', dateAdded: '2024-06-01', mockLink: '/mock-docs/deed-template.docx' },
    { id: 'doc2', name: 'Sales Contract Template', type: 'Template', fileType: 'pdf', category: 'Contract', dateAdded: '2024-05-15', mockLink: '/mock-docs/sales-contract.pdf' },
    { id: 'doc3', name: 'Client A - Signed Offer', type: 'Uploaded', fileType: 'pdf', category: 'Client File', dateAdded: '2024-07-25', mockLink: '/mock-uploads/client-a-offer.pdf' },
    { id: 'doc4', name: 'Client B - Proof of Payment', type: 'Uploaded', fileType: 'image', category: 'Client File', dateAdded: '2024-07-28', mockLink: '/mock-uploads/client-b-payment.jpg' },
    { id: 'doc5', name: 'Plot Availability List', type: 'Uploaded', fileType: 'pdf', category: 'Other', dateAdded: '2024-07-30', mockLink: '/mock-docs/plot-list.pdf' },
];

export default function StaffDocumentsPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Function to get appropriate icon based on file type
    const getFileIcon = (fileType: string) => {
        switch (fileType.toLowerCase()) {
            case 'pdf': return faFilePdf;
            case 'doc':
            case 'docx':
            case 'word': return faFileWord;
            // Add more icons for images, spreadsheets etc. if needed
            default: return faFileAlt; // Fallback icon
        }
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            console.log('Uploading file (mock):', file.name);
            // Add actual upload logic here (e.g., API call)
            alert(`Mock Upload: ${file.name}`);
            // Reset file input
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
        }
    };

    const filteredDocuments = mockDocumentsData.filter(doc =>
        doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <Card>
                 <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                        <CardTitle>Document Center</CardTitle>
                        <CardDescription>Access templates and manage uploaded client documents.</CardDescription>
                    </div>
                     <div className="flex items-center gap-2 w-full sm:w-auto">
                         <div className="relative flex-grow sm:flex-grow-0">
                             <FontAwesomeIcon icon={faSearch} className="absolute left-2.5 top-3 h-4 w-4 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder="Search documents..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-8 w-full sm:w-[250px]"
                            />
                         </div>
                         <Button onClick={handleUploadClick}>
                            <FontAwesomeIcon icon={faUpload} className="mr-2"/> Upload Document
                         </Button>
                         <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            className="hidden" // Hide the actual file input
                        />
                     </div>
                </CardHeader>
                <CardContent>
                    <Tabs defaultValue="all" className="w-full">
                        <TabsList className="mb-4">
                            <TabsTrigger value="all">All Documents</TabsTrigger>
                            <TabsTrigger value="templates">Templates</TabsTrigger>
                            <TabsTrigger value="uploaded">Uploaded Files</TabsTrigger>
                            {/* Add more tabs for categories if needed */}
                             <TabsTrigger value="deeds">Deeds</TabsTrigger>
                             <TabsTrigger value="contracts">Contracts</TabsTrigger>
                        </TabsList>

                        <TabsContent value="all">
                            <DocumentList documents={filteredDocuments} getFileIcon={getFileIcon} />
                        </TabsContent>
                        <TabsContent value="templates">
                            <DocumentList documents={filteredDocuments.filter(d => d.type === 'Template')} getFileIcon={getFileIcon} />
                        </TabsContent>
                        <TabsContent value="uploaded">
                            <DocumentList documents={filteredDocuments.filter(d => d.type === 'Uploaded')} getFileIcon={getFileIcon} />
                        </TabsContent>
                         <TabsContent value="deeds">
                             <DocumentList documents={filteredDocuments.filter(d => d.category === 'Deed')} getFileIcon={getFileIcon} />
                         </TabsContent>
                         <TabsContent value="contracts">
                             <DocumentList documents={filteredDocuments.filter(d => d.category === 'Contract')} getFileIcon={getFileIcon} />
                         </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>
        </div>
    );
}


// Reusable Document List Component
interface DocumentListProps {
    documents: Document[];
    getFileIcon: (fileType: string) => any; // Adjust type if needed
}

function DocumentList({ documents, getFileIcon }: DocumentListProps) {
    if (documents.length === 0) {
        return <p className="text-sm text-muted-foreground text-center py-10">No documents found for this filter.</p>;
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {documents.map(doc => (
                <Card key={doc.id} className="flex flex-col">
                    <CardHeader className="flex-row items-center gap-3 pb-2 space-y-0">
                        <FontAwesomeIcon icon={getFileIcon(doc.fileType)} className="h-7 w-7 text-primary" />
                        <div className="flex-1 min-w-0">
                            <CardTitle className="text-sm font-medium truncate" title={doc.name}>{doc.name}</CardTitle>
                            <CardDescription className="text-xs">{doc.category} ({doc.type})</CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent className="flex-grow pt-1 pb-3">
                        <p className="text-xs text-muted-foreground">Added: {doc.dateAdded}</p>
                    </CardContent>
                    <CardContent className="pt-0 pb-3">
                         <a href={doc.mockLink} download target="_blank" rel="noopener noreferrer">
                            <Button variant="secondary" size="sm" className="w-full">
                                <FontAwesomeIcon icon={faDownload} className="mr-2 h-4 w-4"/> Download
                            </Button>
                         </a>
                          {/* Add Edit/Delete buttons if applicable */}
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
