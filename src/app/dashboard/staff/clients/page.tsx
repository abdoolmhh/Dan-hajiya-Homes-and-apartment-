
'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch, faUserPlus, faComment, faEye, faEdit, faFilter } from "@fortawesome/free-solid-svg-icons";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from 'next/link';
import ClientProfileModal from '@/components/dashboard/staff/ClientProfileModal';
import EditClientModal from '@/components/dashboard/staff/EditClientModal';
import AddClientModal from '@/components/dashboard/staff/AddClientModal';
import { mockClientsData, Client, ClientStatus } from '@/lib/mock-data'; // Use central mock data
import { useToast } from "@/hooks/use-toast";

// Mock current staff ID (replace with actual logged-in staff ID)
const CURRENT_STAFF_ID = 'agent_1';

export default function StaffClientsPage() {
    const [clients, setClients] = useState<Client[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedClientForView, setSelectedClientForView] = useState<Client | null>(null);
    const [selectedClientForEdit, setSelectedClientForEdit] = useState<Client | null>(null);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const { toast } = useToast();

    useEffect(() => {
        // Simulate fetching clients assigned to the current staff member
        setClients(mockClientsData.filter(client => client.assignedAgentId === CURRENT_STAFF_ID));
    }, []);

    const handleViewClient = (client: Client) => {
        setSelectedClientForView(client);
        setIsViewModalOpen(true);
    };

    const handleEditClient = (client: Client) => {
        setSelectedClientForEdit(client);
        setIsEditModalOpen(true);
    };
    
    const handleSaveClient = (updatedClient: Client) => {
        setClients(prevClients => 
            prevClients.map(c => c.id === updatedClient.id ? updatedClient : c)
        );
        toast({ title: "Client Updated", description: `${updatedClient.name}'s details have been updated.` });
        setIsEditModalOpen(false);
    };

    const handleAddClient = (newClient: Client) => {
        setClients(prevClients => [newClient, ...prevClients]);
        // mockClientsData.unshift(newClient); // Also update the "source" if it's mutable mock
        toast({ title: "Client Added", description: `${newClient.name} has been added to your client list.` });
        setIsAddModalOpen(false);
    };

    const filteredClients = clients.filter(client =>
        client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.status.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getStatusBadgeVariant = (status: ClientStatus) => {
        switch (status) {
            case 'Active': return 'default';
            case 'Prospect': return 'secondary';
            case 'New Lead': return 'outline';
            case 'Inactive':
            case 'Churned':
                return 'destructive';
            default: return 'outline';
        }
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                        <CardTitle>Client Management</CardTitle>
                        <CardDescription>View, search, and manage your assigned clients.</CardDescription>
                    </div>
                    <div className="flex items-center gap-2 w-full sm:w-auto">
                         <div className="relative flex-grow sm:flex-grow-0">
                             <FontAwesomeIcon icon={faSearch} className="absolute left-2.5 top-3 h-4 w-4 text-muted-foreground" />
                             <Input
                                type="search"
                                placeholder="Search clients..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-8 w-full sm:w-[250px]"
                            />
                         </div>
                         {/* <Button variant="outline"><FontAwesomeIcon icon={faFilter} className="mr-2"/> Filter</Button> */}
                         <Button onClick={() => setIsAddModalOpen(true)}>
                            <FontAwesomeIcon icon={faUserPlus} className="mr-2 h-4 w-4"/> Add Client
                         </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    {filteredClients.length > 0 ? (
                        <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Client</TableHead>
                                    <TableHead>Email</TableHead>
                                    <TableHead>Phone</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Last Contact</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredClients.map((client) => (
                                    <TableRow key={client.id}>
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <Avatar className="h-9 w-9">
                                                    <AvatarImage src={client.avatar} alt={client.name} data-ai-hint="client avatar" />
                                                    <AvatarFallback>{client.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                                                </Avatar>
                                                <span className="font-medium">{client.name}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-sm text-muted-foreground">{client.email}</TableCell>
                                        <TableCell className="text-sm text-muted-foreground">{client.phone}</TableCell>
                                        <TableCell className="text-sm">
                                            <Badge variant={getStatusBadgeVariant(client.status)}>{client.status}</Badge>
                                        </TableCell>
                                        <TableCell className="text-sm text-muted-foreground">{client.lastContact ? new Date(client.lastContact).toLocaleDateString() : 'N/A'}</TableCell>
                                        <TableCell className="text-right space-x-1">
                                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleViewClient(client)} title="View Profile">
                                                <FontAwesomeIcon icon={faEye} />
                                            </Button>
                                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleEditClient(client)} title="Edit Client">
                                                <FontAwesomeIcon icon={faEdit} />
                                            </Button>
                                            <Link href={`/dashboard/client/chat?clientId=${client.id}`} passHref>
                                                <Button variant="ghost" size="icon" className="h-8 w-8" title="Chat">
                                                    <FontAwesomeIcon icon={faComment} />
                                                </Button>
                                            </Link>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                        </div>
                    ) : (
                        <p className="text-sm text-muted-foreground text-center py-10">No clients found matching your search or none assigned.</p>
                    )}
                    {/* Add Pagination if needed */}
                </CardContent>
            </Card>

            {selectedClientForView && (
                <ClientProfileModal
                    client={selectedClientForView}
                    isOpen={isViewModalOpen}
                    onClose={() => setIsViewModalOpen(false)}
                />
            )}
            {selectedClientForEdit && (
                <EditClientModal
                    client={selectedClientForEdit}
                    isOpen={isEditModalOpen}
                    onClose={() => setIsEditModalOpen(false)}
                    onSave={handleSaveClient}
                />
            )}
            <AddClientModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                onSave={handleAddClient}
                assignedAgentId={CURRENT_STAFF_ID}
            />
        </div>
    );
}
