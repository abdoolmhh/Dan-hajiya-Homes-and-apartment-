
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilePdf, faFileWord, faDownload, faSearch, faFileImage, faFileArchive, faFileAlt } from "@fortawesome/free-solid-svg-icons";
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';

// Mock technical document data
interface TechnicalDocument {
    id: string;
    name: string;
    category: 'Blueprint' | 'Specification' | 'Safety Guideline' | 'Material Data' | 'Survey Plan' | 'Other';
    fileType: 'pdf' | 'docx' | 'dwg' | 'jpg' | 'zip' | string; // dwg for CAD, jpg for site photos
    dateAdded: string;
    version?: string;
    mockLink: string; // Link to mock file for download
    projectId?: string; // Optional: Link to a specific project
}

const mockTechnicalDocuments: TechnicalDocument[] = [
    { id: 'techdoc1', name: 'Dan Mama City - Zone A Master Blueprint', category: 'Blueprint', fileType: 'dwg', dateAdded: '2024-01-15', version: '2.1', mockLink: '#', projectId: 'proj_6' },
    { id: 'techdoc2', name: 'Structural Steel Specifications (General)', category: 'Specification', fileType: 'pdf', dateAdded: '2023-11-20', mockLink: '#' },
    { id: 'techdoc3', name: 'Site Safety Manual Rev C', category: 'Safety Guideline', fileType: 'docx', dateAdded: '2024-03-01', mockLink: '#' },
    { id: 'techdoc4', name: 'Concrete Mix Design - M25 Grade', category: 'Material Data', fileType: 'pdf', dateAdded: '2024-02-10', mockLink: '#' },
    { id: 'techdoc5', name: 'Katampe Extension - Plot 22 Survey', category: 'Survey Plan', fileType: 'pdf', dateAdded: '2024-05-05', mockLink: '#', projectId: 'KAT-EXT-PLOT-22' },
    { id: 'techdoc6', name: 'Project Alpha - Geotechnical Report', category: 'Other', fileType: 'zip', dateAdded: '2024-06-18', mockLink: '#' },
];

const documentCategories: TechnicalDocument['category'][] = ['Blueprint', 'Specification', 'Safety Guideline', 'Material Data', 'Survey Plan', 'Other'];

export default function EngineerDocumentsPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [activeTab, setActiveTab] = useState<TechnicalDocument['category'] | 'all'>('all');

    const getFileIcon = (fileType: string): IconDefinition => {
        const ft = fileType.toLowerCase();
        if (ft === 'pdf') return faFilePdf;
        if (ft === 'doc' || ft === 'docx') return faFileWord;
        if (ft === 'jpg' || ft === 'jpeg' || ft === 'png') return faFileImage;
        if (ft === 'zip' || ft === 'rar') return faFileArchive;
        return faFileAlt; // Default icon
    };

    const filteredDocuments = mockTechnicalDocuments.filter(doc =>
        (doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
         (doc.projectId && doc.projectId.toLowerCase().includes(searchTerm.toLowerCase()))) &&
        (activeTab === 'all' || doc.category === activeTab)
    ).sort((a,b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime());

    return (
        <div className="space-y-6">
            <Card>
                 <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                        <CardTitle className="flex items-center gap-2"><FontAwesomeIcon icon={faFilePdf}/> Technical Document Library</CardTitle>
                        <CardDescription>Access blueprints, specifications, safety guidelines, and other technical files.</CardDescription>
                    </div>
                     <div className="relative flex-grow sm:flex-grow-0 w-full sm:w-auto max-w-xs">
                         <FontAwesomeIcon icon={faSearch} className="absolute left-2.5 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                            type="search"
                            placeholder="Search documents or Project ID..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-8 w-full"
                        />
                     </div>
                </CardHeader>
                <CardContent>
                    <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as TechnicalDocument['category'] | 'all')} className="w-full">
                        <TabsList className="mb-4 overflow-x-auto whitespace-nowrap">
                            <TabsTrigger value="all">All Documents</TabsTrigger>
                            {documentCategories.map(category => (
                                <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
                            ))}
                        </TabsList>

                        <TabsContent value={activeTab}>
                            {filteredDocuments.length > 0 ? (
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                                    {filteredDocuments.map(doc => (
                                        <Card key={doc.id} className="flex flex-col">
                                            <CardHeader className="flex-row items-center gap-3 pb-2 space-y-0">
                                                <FontAwesomeIcon icon={getFileIcon(doc.fileType)} className="h-7 w-7 text-primary" />
                                                <div className="flex-1 min-w-0">
                                                    <CardTitle className="text-sm font-medium truncate" title={doc.name}>{doc.name}</CardTitle>
                                                    <CardDescription className="text-xs">{doc.category} {doc.version && `(v${doc.version})`}</CardDescription>
                                                </div>
                                            </CardHeader>
                                            <CardContent className="flex-grow pt-1 pb-3">
                                                <p className="text-xs text-muted-foreground">Added: {doc.dateAdded}</p>
                                                {doc.projectId && <p className="text-xs text-muted-foreground">Project ID: {doc.projectId}</p>}
                                            </CardContent>
                                            <CardContent className="pt-0 pb-3">
                                                 <a href={doc.mockLink} download target="_blank" rel="noopener noreferrer">
                                                    <Button variant="secondary" size="sm" className="w-full">
                                                        <FontAwesomeIcon icon={faDownload} className="mr-2 h-4 w-4"/> Download
                                                    </Button>
                                                 </a>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-muted-foreground text-center py-10">No documents found for this filter.</p>
                            )}
                        </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>
        </div>
    );
}
