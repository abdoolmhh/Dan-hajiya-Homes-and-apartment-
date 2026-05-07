
'use client';

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUsers, faBookOpen, faChartLine, faMoneyCheckDollar, faClipboardUser } from "@fortawesome/free-solid-svg-icons"; // Added faClipboardUser

const hrNavItems = [
    { href: "/dashboard/admin/hr", label: "Overview", icon: null }, // No icon for overview tab itself
    { href: "/dashboard/admin/hr/employees", label: "Employees", icon: faUsers },
    { href: "/dashboard/admin/hr/attendance", label: "Attendance", icon: faClipboardUser }, // Added Attendance
    { href: "/dashboard/admin/hr/training", label: "Training", icon: faBookOpen },
    { href: "/dashboard/admin/hr/performance", label: "Performance", icon: faChartLine },
    { href: "/dashboard/admin/hr/payroll", label: "Payroll", icon: faMoneyCheckDollar },
];

export default function HRLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    // Determine the active tab value based on the current path
    // Ensure "/dashboard/admin/hr" (overview) is distinct from "/dashboard/admin/hr/..."
    let activeTabValue = hrNavItems[0].href; // Default to overview
    for (const item of hrNavItems) {
        if (item.href !== "/dashboard/admin/hr" && pathname.startsWith(item.href)) {
            activeTabValue = item.href;
            break;
        } else if (pathname === item.href) {
            activeTabValue = item.href;
            break;
        }
    }


    return (
        <div className="space-y-6">
            <Tabs value={activeTabValue} className="w-full">
                <TabsList className="grid w-full grid-cols-6 mb-6"> {/* Adjust grid-cols based on items */}
                    {hrNavItems.map((item) => (
                       <TabsTrigger key={item.href} value={item.href} asChild>
                           <Link href={item.href} className="flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
                             {item.icon && <FontAwesomeIcon icon={item.icon} className="h-3.5 w-3.5 sm:h-4 sm:w-4" />}
                             {item.label}
                           </Link>
                       </TabsTrigger>
                    ))}
                </TabsList>
                {/* Content will be rendered based on the active route */}
                 {children}
            </Tabs>
        </div>
    );
}
