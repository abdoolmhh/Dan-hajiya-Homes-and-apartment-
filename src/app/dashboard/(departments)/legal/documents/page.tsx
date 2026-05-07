import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilePdf, faFileWord, faFileContract, faPlus, faDownload, faEdit, faTrash } from "@fortawesome/free-solid-svg-icons";
import { Input } from "@/components/ui/input";

// Mock Data - Replace with actual fetching
type DocumentType = 'Deed' | 'Contract' | 'Lease Agreement' | 'Offer Letter';
const mockDocuments = [
  { id: 'doc_deed_01', name: "Standard Plot Deed", type: 'Deed' as DocumentType, version: '1.2', lastUpdated: '2024-06-15', fileType: 'pdf', mockLink: '/mock-docs/standard-deed.pdf' },
  { id: 'doc_contract_01', name: "Sales Contract Template", type: 'Contract' as DocumentType, version: '2.0', lastUpdated: '2024-07-01', fileType: 'word', mockLink: '/mock-docs/sales-contract.docx' },
  { id: 'doc_lease_01', name: "Commercial Lease Agreement", type: 'Lease Agreement' as DocumentType, version: '1.0', lastUpdated: '2024-05-20', fileType: 'pdf', mockLink: '/mock-docs/commercial-lease.pdf' },
  { id: 'doc_offer_01', name: "Plot Offer Letter", type: 'Offer Letter' as DocumentType, version: '1.1', lastUpdated: '2024-07-10', fileType: 'word', mockLink: '/mock-docs/offer-letter.docx' },
];

export default function DocumentTemplatesPage() {

   const getFileIcon = (fileType: string) => {
        switch(fileType.toLowerCase()) {
            case 'pdf': return faFilePdf;
            case 'word':
            case 'docx':
                return faFileWord;
            default: return faFileContract;
        }
   };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Legal Document Templates</CardTitle>
            <CardDescription>Manage and access standard legal documents.</CardDescription>
          </div>
           {/* Add Dialog Trigger for Upload/Create */}
           <Button><FontAwesomeIcon icon={faPlus} className="mr-2 h-4 w-4"/> Add Template (Mock)</Button>
        </CardHeader>
        <CardContent>
           <div className="mb-4">
                {/* Search Input */}
               <Input placeholder="Search templates..." className="max-w-sm"/>
           </div>

           {mockDocuments.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mockDocuments.map((doc) => (
                <Card key={doc.id} className="flex flex-col">
                   <CardHeader className="flex-row items-center gap-4 pb-2">
                       <FontAwesomeIcon icon={getFileIcon(doc.fileType)} className="h-8 w-8 text-primary" />
                       <div>
                           <CardTitle className="text-lg">{doc.name}</CardTitle>
                           <CardDescription>Type: {doc.type} | v{doc.version}</CardDescription>
                       </div>
                   </CardHeader>
                  <CardContent className="flex-grow">
                      <p className="text-xs text-muted-foreground">Last Updated: {doc.lastUpdated}</p>
                  </CardContent>
                   <CardContent className="pt-2 flex gap-2 justify-end">
                       {/* Add Edit/Delete Dialog Triggers */}
                       <Button variant="ghost" size="icon" className="h-8 w-8">
                            <FontAwesomeIcon icon={faEdit} className="h-4 w-4" />
                             <span className="sr-only">Edit</span>
                       </Button>
                        <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive/80 h-8 w-8">
                            <FontAwesomeIcon icon={faTrash} className="h-4 w-4" />
                             <span className="sr-only">Delete</span>
                       </Button>
                       <a href={doc.mockLink} download target="_blank" rel="noopener noreferrer">
                           <Button variant="secondary" size="sm">
                               <FontAwesomeIcon icon={faDownload} className="mr-2 h-4 w-4"/> Download
                           </Button>
                        </a>
                   </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-8">No document templates found.</p>
          )}
           {/* Add Pagination */}
        </CardContent>
      </Card>
    </div>
  );
}
