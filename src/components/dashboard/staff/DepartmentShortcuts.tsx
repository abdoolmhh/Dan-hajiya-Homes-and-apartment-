
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faExclamationTriangle, faFileSignature, faShareAlt } from "@fortawesome/free-solid-svg-icons";

interface DepartmentShortcutsProps {
    role: string; // 'IT', 'Legal', 'Marketing'
}

export default function DepartmentShortcuts({ role }: DepartmentShortcutsProps) {
    const getShortcuts = () => {
        switch (role) {
            case 'IT':
                return (
                    <Button variant="destructive" className="w-full">
                        <FontAwesomeIcon icon={faExclamationTriangle} className="mr-2" /> Report Critical Issue
                    </Button>
                );
            case 'Legal':
                return (
                    <Button variant="secondary" className="w-full">
                         <FontAwesomeIcon icon={faFileSignature} className="mr-2" /> Request Contract Review
                    </Button>
                );
            case 'Marketing':
                return (
                     <Button variant="default" className="w-full">
                        <FontAwesomeIcon icon={faShareAlt} className="mr-2" /> Get Promo Links
                    </Button>
                );
            default:
                return null; // No shortcuts for other roles
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-lg">{role} Tools</CardTitle>
                <CardDescription>Quick actions relevant to your department.</CardDescription>
            </CardHeader>
            <CardContent>
                {getShortcuts()}
                 {/* Add more specific shortcuts if needed */}
            </CardContent>
        </Card>
    );
}
