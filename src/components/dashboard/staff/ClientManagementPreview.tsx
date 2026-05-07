'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faComment, faEye } from "@fortawesome/free-solid-svg-icons";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from 'next/link';
import ClientProfileModal from './ClientProfileModal'; // Assuming this modal exists

// Mock data - replace with actual data for the logged-in staff member
const mockClients = [
    { id: 'c1', name: 'Musa Ahmed', avatar: 'https://picsum.photos/seed/musa/100', lastContact: '2 days ago', nextAction: 'Send deed PDF' },
    { id: 'c2', name: 'Fatima Bello', avatar: 'https://picsum.photos/seed/fatima/100', lastContact: '5 days ago', nextAction: 'Follow up on tour feedback' },
    { id: 'c3', name: 'Tunde Cole', avatar: 'https://picsum.photos/seed/tunde/100', lastContact: '1 week ago', nextAction: 'Check budget confirmation' },
];

type Client = typeof mockClients[0];


export default function ClientManagementPreview() {
    const [selectedClient, setSelectedClient] = useState<Client | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleViewClient = (client: Client) => {
        setSelectedClient(client);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedClient(null);
    };


    return (
        <Card>
            <CardHeader>
                <CardTitle>My Clients</CardTitle>
                <CardDescription>Quick overview of your assigned clients and next actions.</CardDescription>
            </CardHeader>
            <CardContent>
                {mockClients.length > 0 ? (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Client</TableHead>
                                <TableHead>Last Contact</TableHead>
                                <TableHead>Next Action</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {mockClients.slice(0, 5).map((client) => ( // Show first 5 clients
                                <TableRow key={client.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <Avatar className="h-8 w-8">
                                                <AvatarImage src={client.avatar} alt={client.name} />
                                                <AvatarFallback>{client.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                                            </Avatar>
                                            <span className="font-medium">{client.name}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-sm text-muted-foreground">{client.lastContact}</TableCell>
                                    <TableCell className="text-sm">{client.nextAction}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="icon" className="mr-1 h-8 w-8" onClick={() => handleViewClient(client)} title="View Profile">
                                            <FontAwesomeIcon icon={faEye} />
                                        </Button>
                                        <Link href={`/dashboard/client/chat?clientId=${client.id}`} passHref> {/* Adjust chat link */}
                                           <Button variant="ghost" size="icon" className="h-8 w-8" title="Chat">
                                               <FontAwesomeIcon icon={faComment} />
                                           </Button>
                                        </Link>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                ) : (
                     <p className="text-sm text-muted-foreground text-center py-4">No clients assigned yet.</p>
                )}
                 <div className="mt-4 text-right">
                     <Link href="/dashboard/staff/clients">
                         <Button variant="link" size="sm">View All Clients</Button>
                     </Link>
                 </div>
            </CardContent>

            {selectedClient && (
                <ClientProfileModal
                    client={selectedClient}
                    isOpen={isModalOpen}
                    onClose={closeModal}
                />
            )}
        </Card>
    );
}
