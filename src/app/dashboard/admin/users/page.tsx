
'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUserPlus, faEdit, faTrashAlt, faSearch, faEye } from '@fortawesome/free-solid-svg-icons';
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// Remove mockUsers import, we will fetch from Supabase
// import { mockUsers as initialMockUsers } from '@/lib/mock-data';
import type { Employee as User, EmployeeStatus } from '@/lib/mock-data'; // User type can be refined based on Supabase table
import EditUserModal from '@/components/dashboard/admin/users/EditUserModal';
import ClientSalesHistoryModal from '@/components/dashboard/admin/users/ClientSalesHistoryModal';
import DeleteUserDialog from '@/components/dashboard/admin/users/DeleteUserDialog';
import { useToast } from "@/hooks/use-toast";
import { supabase } from '@/lib/supabaseClient'; // Import Supabase client

const allRoles = ["Agent", "Staff", "Client", "Admin", "CEO", "IT", "Legal", "Marketing", "IT Specialist", "Legal Counsel", "Marketing Manager", "Senior Agent", "Junior Agent", "Team Lead", "Engineer"];
const uniqueRoles = [...new Set(allRoles)];
const userStatuses: EmployeeStatus[] = ["Active", "Inactive", "Pending"];


export default function UserManagementPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [isSalesHistoryModalOpen, setIsSalesHistoryModalOpen] = useState(false);
  const [selectedClientForHistory, setSelectedClientForHistory] = useState<User | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);

  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState('');
  const [newUserStatus, setNewUserStatus] = useState<EmployeeStatus>('Active');
  const [newUserPhone, setNewUserPhone] = useState('');
  const [newUserDepartment, setNewUserDepartment] = useState('');
  const [newUserSalary, setNewUserSalary] = useState('');


  const { toast } = useToast();

  // Fetch users from Supabase
  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    setIsLoading(true);
    const { data, error } = await supabase
      .from('users') // Ensure 'users' matches your table name
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching users:', error);
      toast({ title: "Error", description: `Failed to fetch users: ${error.message}`, variant: "destructive" });
      setUsers([]); // Set to empty array on error
    } else {
      // Map Supabase data to User type. Adjust fields as needed.
      const fetchedUsers: User[] = data.map((dbUser: any) => ({
        id: dbUser.id, // Assuming Supabase returns UUID as id
        name: dbUser.name || 'N/A',
        email: dbUser.email || 'N/A',
        role: dbUser.role || 'N/A',
        status: dbUser.status || 'Pending',
        avatar: dbUser.avatar_url || `https://placehold.co/100x100.png?text=${(dbUser.name || 'U').charAt(0)}`,
        department: dbUser.department || 'N/A',
        joinDate: dbUser.join_date ? new Date(dbUser.join_date).toISOString().split('T')[0] : 'N/A',
        phone: dbUser.phone || '',
        salary: dbUser.salary || 0,
      }));
      setUsers(fetchedUsers);
    }
    setIsLoading(false);
  }

  const filteredUsers = users.filter(user =>
    (user.name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
    (user.email?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
    (user.role?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
    (user.status?.toLowerCase() || '').includes(searchTerm.toLowerCase())
  );

  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName || !newUserEmail || !newUserRole) {
      toast({ title: "Error", description: "Name, Email, and Role are required.", variant: "destructive" });
      return;
    }

    // Note: Adding a user to Supabase Auth and then to your public.users table
    // usually involves a server-side function or specific Supabase Auth methods.
    // This example will only insert into the public.users table and assumes
    // the 'id' would match an existing auth.users.id or you handle user creation in Supabase Auth separately.
    // For a full solution, you'd use Supabase Auth for signup, which creates an auth.users entry.
    // Then, you might use a trigger or a separate call to create the corresponding profile in your public.users table.

    // For this example, we'll mock adding to the public.users table.
    // A real implementation would first create user with Supabase Auth, get ID, then insert here.
    
    // This is a simplified insert. In a real app, you'd likely create the auth user first.
    // For this mock, we assume the user ID would come from an auth process.
    // Here, we just create a new record for demonstration.
    // You MUST ensure the 'id' matches a user in auth.users table if you have RLS policies based on auth.uid() = id.
    // This example does NOT create an auth user.
    
    const { data: newUser, error } = await supabase
      .from('users')
      .insert([{ 
        // id: generated_uuid, // Supabase handles this if PK is UUID and default gen_random_uuid()
        name: newUserName, 
        email: newUserEmail, 
        role: newUserRole, 
        status: newUserStatus,
        phone: newUserPhone,
        department: newUserDepartment,
        salary: newUserSalary ? parseFloat(newUserSalary) : 0,
        join_date: new Date().toISOString().split('T')[0], // Set join date to today
        // avatar_url could be set here too
      }])
      .select() // To get the inserted row back
      .single(); // Assuming only one row is inserted

    if (error) {
      console.error('Error adding user:', error);
      toast({ title: "Error Adding User", description: error.message, variant: "destructive" });
    } else if (newUser) {
      fetchUsers(); // Re-fetch users to update the list
      toast({ title: "User Added", description: `${newUserName} has been added.` });
      setIsAddModalOpen(false);
      setNewUserName(''); setNewUserEmail(''); setNewUserRole(''); setNewUserStatus('Active');
      setNewUserPhone(''); setNewUserDepartment(''); setNewUserSalary('');
    }
  };

  const openEditModal = (user: User) => {
    setEditingUser(user);
    setIsEditModalOpen(true);
  };

  const handleUpdateUser = async (updatedUser: User) => {
    if (!updatedUser.id) {
        toast({ title: "Error", description: "User ID is missing.", variant: "destructive" });
        return;
    }
    // Prepare data for Supabase, ensure fields match table columns
    const { data, error } = await supabase
      .from('users')
      .update({ 
        name: updatedUser.name, 
        email: updatedUser.email, 
        role: updatedUser.role, 
        status: updatedUser.status,
        phone: updatedUser.phone,
        department: updatedUser.department,
        salary: updatedUser.salary,
        // join_date: updatedUser.joinDate, // Usually joinDate is not updated
        avatar_url: updatedUser.avatar,
       })
      .eq('id', updatedUser.id);

    if (error) {
      console.error('Error updating user:', error);
      toast({ title: "Error Updating User", description: error.message, variant: "destructive" });
    } else {
      fetchUsers(); // Re-fetch to reflect changes
      toast({ title: "User Updated", description: `${updatedUser.name}'s profile has been updated.`});
      setIsEditModalOpen(false);
    }
  };

  const openSalesHistoryModal = (client: User) => {
    if (client.role?.toLowerCase() === 'client') {
      setSelectedClientForHistory(client);
      setIsSalesHistoryModalOpen(true);
    } else {
      toast({ title: "Not a Client", description: "Sales history is only available for client roles.", variant: "destructive" });
    }
  };

  const openDeleteModal = (user: User) => {
    setUserToDelete(user);
    setIsDeleteModalOpen(true);
  };

  const confirmDeleteUser = async () => {
    if (userToDelete && userToDelete.id) {
      const { error } = await supabase
        .from('users')
        .delete()
        .eq('id', userToDelete.id);

      if (error) {
        console.error('Error deleting user:', error);
        toast({ title: "Error Deleting User", description: error.message, variant: "destructive" });
      } else {
        fetchUsers(); // Re-fetch
        toast({ title: "User Deleted", description: `${userToDelete.name} has been deleted.`, variant: "destructive" });
        setIsDeleteModalOpen(false);
        setUserToDelete(null);
      }
    }
  };

   const getRoleBadgeVariant = (role: string) => {
       switch (role?.toLowerCase()) {
           case 'admin': case 'ceo': return 'default';
           case 'it': case 'legal': case 'marketing': case 'it specialist': case 'legal counsel': case 'marketing manager': case 'engineer': return 'secondary';
           case 'agent': case 'staff': case 'senior agent': case 'junior agent': case 'team lead': return 'outline';
           case 'client': return 'outline'; 
           default: return 'outline';
       }
   };

  if (isLoading) {
    return <div className="flex justify-center items-center h-64"><p>Loading users...</p></div>;
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>User Management</CardTitle>
            <CardDescription>Add, edit, and manage users and their roles.</CardDescription>
          </div>
           <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
              <DialogTrigger asChild>
                  <Button onClick={() => setIsAddModalOpen(true)}><FontAwesomeIcon icon={faUserPlus} className="mr-2 h-4 w-4" /> Add User</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>Add New User Profile</DialogTitle>
                  <DialogDescription>
                    Fill in the details for the new user. This creates a profile in the 'users' table. Ensure a corresponding Supabase Auth user exists or is created separately.
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleAddUser}>
                  <div className="grid gap-4 py-4">
                    {/* Form fields for adding user - Name, Email, Role, Status, Phone, Department, Salary etc. */}
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="name" className="text-right">Name</Label>
                      <Input id="name" value={newUserName} onChange={(e) => setNewUserName(e.target.value)} placeholder="John Doe" className="col-span-3" required />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="email" className="text-right">Email</Label>
                      <Input id="email" type="email" value={newUserEmail} onChange={(e) => setNewUserEmail(e.target.value)} placeholder="john@example.com" className="col-span-3" required />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="phone" className="text-right">Phone</Label>
                      <Input id="phone" type="tel" value={newUserPhone} onChange={(e) => setNewUserPhone(e.target.value)} placeholder="08012345678" className="col-span-3" />
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="role" className="text-right">Role</Label>
                       <Select value={newUserRole} onValueChange={(value) => setNewUserRole(value as string)} required>
                         <SelectTrigger id="role" className="col-span-3"><SelectValue placeholder="Select role" /></SelectTrigger>
                         <SelectContent>
                            {uniqueRoles.map(role => (
                               <SelectItem key={role} value={role}>{role}</SelectItem>
                            ))}
                         </SelectContent>
                      </Select>
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="department" className="text-right">Department</Label>
                      <Input id="department" value={newUserDepartment} onChange={(e) => setNewUserDepartment(e.target.value)} placeholder="e.g., Sales" className="col-span-3" />
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="salary" className="text-right">Salary (NGN)</Label>
                      <Input id="salary" type="number" value={newUserSalary} onChange={(e) => setNewUserSalary(e.target.value)} placeholder="e.g., 250000" className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="status" className="text-right">Status</Label>
                        <Select value={newUserStatus} onValueChange={(value) => setNewUserStatus(value as EmployeeStatus)} required>
                            <SelectTrigger id="status" className="col-span-3"><SelectValue /></SelectTrigger>
                            <SelectContent>
                                {userStatuses.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                  </div>
                  <DialogFooter>
                    <DialogClose asChild><Button type="button" variant="outline" onClick={() => setIsAddModalOpen(false)}>Cancel</Button></DialogClose>
                    <Button type="submit">Save User Profile</Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex items-center gap-4">
             <div className="relative w-full max-w-sm">
                  <FontAwesomeIcon icon={faSearch} className="absolute left-2.5 top-3 h-4 w-4 text-muted-foreground" />
                <Input type="search" placeholder="Search users..." className="pl-8" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
            </div>
          </div>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>
                        <Badge variant={getRoleBadgeVariant(user.role || '')}>{user.role}</Badge>
                    </TableCell>
                     <TableCell>
                        <Badge variant={user.status === 'Active' ? 'default' : 'destructive'} className={user.status === 'Active' ? '' : ''}>
                         {user.status}
                       </Badge>
                     </TableCell>
                    <TableCell className="text-right space-x-1">
                      {user.role?.toLowerCase() === 'client' && (
                         <Button variant="ghost" size="icon" className="h-8 w-8" title="View Sales History" onClick={() => openSalesHistoryModal(user)}>
                           <FontAwesomeIcon icon={faEye} className="h-4 w-4"/>
                         </Button>
                      )}
                      <Button variant="ghost" size="icon" className="h-8 w-8" title="Edit User" onClick={() => openEditModal(user)}>
                         <FontAwesomeIcon icon={faEdit} className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive/80 h-8 w-8" title="Delete User" onClick={() => openDeleteModal(user)}>
                         <FontAwesomeIcon icon={faTrashAlt} className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
           {filteredUsers.length === 0 && !isLoading && <p className="text-center text-muted-foreground py-4">No users found.</p>}
        </CardContent>
      </Card>

      {editingUser && (
        <EditUserModal
            user={editingUser}
            isOpen={isEditModalOpen}
            onClose={() => { setIsEditModalOpen(false); setEditingUser(null); }}
            onSave={handleUpdateUser}
            // Pass allRoles and userStatuses to EditUserModal if needed for dropdowns
            allRoles={uniqueRoles} 
            userStatuses={userStatuses}
        />
      )}

      {selectedClientForHistory && (
        <ClientSalesHistoryModal
            client={selectedClientForHistory}
            isOpen={isSalesHistoryModalOpen}
            onClose={() => setIsSalesHistoryModalOpen(false)}
        />
      )}

      {userToDelete && (
        <DeleteUserDialog
          isOpen={isDeleteModalOpen}
          onClose={() => setIsDeleteModalOpen(false)}
          onConfirm={confirmDeleteUser}
          userName={userToDelete.name || 'this user'}
        />
      )}
    </div>
  );
}
