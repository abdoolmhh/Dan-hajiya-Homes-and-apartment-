
import type { ChartData } from 'chart.js';
import { StaticImport } from 'next/dist/shared/lib/get-img-props';
import {
    faShoppingCart, faClipboardCheck, faFilePdf, faCalendarCheck, faTools, faHardHat,
    faBuilding, faHandshake, faConciergeBell, faWifi, faGem, faUsersCog,
    faLandmark, faBullhorn, type IconDefinition, faUserCircle, faDollarSign, faTags,
    faShieldAlt, faFileCirclePlus, faTrashAlt, faLink, faProjectDiagram, faSearchLocation,
    faTachometerAlt, faUsers, faBriefcase, faHeadset, faServer, faFileContract, faGavel,
    faInbox, faPaperPlane, faFileLines, faUserTie, faCalendarDays, faMoneyBillWave,
    faPrint, faClock, faUserPlus, faEdit, faFilter, faEye, faSearch, faStar,
    faCalendarPlus, faHome, faWarehouse, faBed, faBath, faSwimmingPool, faTree,
    faVectorSquare, faTimeline, faLightbulb, faGift, faMapPin, faRulerCombined,
    faMapMarkerAlt, faArrowRight, faHistory, faStickyNote, faComment, faArrowTrendUp,
    faPercentage, faStoreSlash, faUserClock, faTasks,
    faChartLine, faExclamationTriangle, faUserSlash, // Added faUserSlash from previous fix
    faHourglassStart, faHammer, faPaintRoller, faPlug, faTint, faCheck, faDraftingCompass, faCity, faKey, faCogs, faThumbsUp, faHomeUser, faTreeCity, faBuildingUser, faTrophy,
    faGlobe,
    faWrench, faScrewdriver, faPaintBrush, faRuler,
    faPhoneVolume,
    faFileUpload,
    faEnvelopeOpenText,
    faSitemap, // New icon for Branch
    faFingerprint,
    faSignal,
} from '@fortawesome/free-solid-svg-icons';


// --- NEW: Branch Data Model ---
export interface Branch {
  id: string;
  name: string;
  location: string;
  icon?: IconDefinition;
}

export const mockBranches: Branch[] = [
  { id: 'branch_abuja', name: "Abuja HQ", location: "Abuja, FCT", icon: faSitemap },
  { id: 'branch_lagos', name: "Lagos Branch", location: "Lagos, LA", icon: faSitemap },
  { id: 'branch_ph', name: "Port Harcourt Branch", location: "Port Harcourt, RV", icon: faSitemap },
];
// --- END NEW ---


export const kpiMockData = {
  totalRevenue: 75000000,
  revenueChange: 12,
  totalPlots: 1250,
  plotsChange: 5,
  soldPlots: 870,
  soldPlotsChange: -3,
  activeAgents: 18,
  activeAgentsChange: 8,
  topAgent: { name: "Amina Agent", sales: 12 },
  predictedSalesNextMonth: 8500000,
  customerCount: 250,
  segmentCount: 5,
  companyIncome: 120000000,
  companyExpenses: 45000000,
  companyBalance: 75000000,
  dealsClosedThisMonth: 15,
  topAgentWeekly: { name: "Alice Smith", deals: 5 },
  mostSoldEstateQuarterly: "Dan Mama City",
  monthlySales: 15,
  monthlyRevenue: 25000000,
  salesByLocation: [
    { location: "Dan mama City", sales: 25000000 },
    { location: "Katampe Ext.", sales: 15000000 },
    { location: "Idu", sales: 12500000 },
    { location: "Kuje", sales: 10000000 },
    { location: "Orozo", sales: 7500000 },
    { location: "Guzape 2", sales: 9000000 },
    { location: "Katampe Hilltop", sales: 6000000 },
  ],
  pipelineProjection: {
    dealsInProgress: 25,
    expectedAmount: 45000000,
    avgDealCloseRate: 65,
    forecastConfidence: 'High' as 'High' | 'Medium' | 'Low',
  },
  heatmapData: [
    { estate: 'Katampe Extension', plotsSold: 120, avgTimeToClose: 45, demandRating: 5 },
    { estate: 'Guzape 2', plotsSold: 90, avgTimeToClose: 60, demandRating: 4 },
    { estate: 'Orozo', plotsSold: 75, avgTimeToClose: 50, demandRating: 4 },
    { estate: 'Dan mama City', plotsSold: 250, avgTimeToClose: 55, demandRating: 5 },
    { estate: 'Idu', plotsSold: 100, avgTimeToClose: 65, demandRating: 3 },
  ],
  estateNames: ["Dan Mama City", "Hillcrest Villa", "Elm Vila", "Katampe Extension", "Guzape 2", "Orozo", "Idu", "Kuje", "Katampe Hilltop"],
};

export type PlotStatus = 'available' | 'sold' | 'reserved' | 'for sale' | 'for rent' | 'Deposit Paid';
export interface PropertyDocument {
    type: 'Deed Draft' | 'Layout' | 'Survey' | 'Sale Agreement' | 'Payment Receipt' | 'RofO' | 'Final Deed' | string;
    link: string;
    status?: 'Issued' | 'Pending' | 'Uploaded' | 'New' | string;
}
export interface Property {
  id: string;
  name: string;
  status: PlotStatus;
  location: 'Idu' | 'Orozo' | 'Guzape 2' | 'Katampe Hilltop' | 'Katampe Extension' | 'Kuje' | 'Dan mama City' | 'Unknown';
  propertyType: 'Duplex' | 'Bungalow' | 'Villa' | 'Apartment' | 'Plot';
  bedrooms?: number;
  price: number;
  size: number;
  accessibilityFeatures?: ('Smart IoT' | 'Tennis Gate' | 'Power Supply')[];
  imageUrls?: string[];
  dataAiHint?: string;
  assignedAgent?: string; // Agent ID
  description?: string;
  toilets?: number;
  floors?: number;
  pool?: boolean;
  parkAccess?: boolean;
  estateName?: string;
  documents?: PropertyDocument[];
  branchId: string; // <-- ADDED
}

export const initialProperties: Property[] = [
  { id: 'KAT-EXT-DUP-01', name: "Modern Duplex in Katampe Ext.", location: 'Katampe Extension', estateName: 'Katampe Extension', propertyType: 'Duplex', status: 'for sale', price: 85000000, size: 350, bedrooms: 4, accessibilityFeatures: ['Smart IoT', 'Power Supply'], imageUrls: ['https://placehold.co/600x400.png'], dataAiHint: "modern duplex exterior katampe", assignedAgent: "agent_1", description: "Spacious 4-bedroom duplex with smart home features in Katampe Extension.", documents: [{type: 'Deed Draft', link: '#mock-deed-kat-ext-01', status: 'Pending'}], branchId: 'branch_abuja' },
  { id: 'IDU-BUNG-05', name: "Cozy Bungalow in Idu", location: 'Idu', estateName: 'Idu Residential', propertyType: 'Bungalow', status: 'sold', price: 45000000, size: 280, bedrooms: 3, accessibilityFeatures: ['Power Supply'], imageUrls: ['https://placehold.co/600x400.png'], dataAiHint: "cozy bungalow garden idu", assignedAgent: "agent_2", description: "Charming 3-bedroom bungalow with a beautiful garden in Idu." , documents: [{type: 'Sale Agreement', link: '#mock-agreement-idu-05', status: 'Issued'}], branchId: 'branch_abuja' },
  { id: 'GUZ-VILLA-02', name: "Luxury Villa in Guzape", location: 'Guzape 2', estateName: 'Guzape Premium Estate', propertyType: 'Villa', status: 'for rent', price: 150000000, size: 600, bedrooms: 6, accessibilityFeatures: ['Smart IoT', 'Tennis Gate', 'Power Supply'], imageUrls: ['https://placehold.co/600x400.png'], dataAiHint: "luxury villa pool guzape", assignedAgent: "agent_3", description: "Exquisite 6-bedroom villa with a private pool and tennis gate access in Guzape 2.", branchId: 'branch_lagos' },
  { id: 'ORO-APT-12B', name: "Contemporary Apartment in Orozo", location: 'Orozo', estateName: 'Orozo Modern Living', propertyType: 'Apartment', status: 'available', price: 35000000, size: 180, bedrooms: 2, accessibilityFeatures: ['Smart IoT'], imageUrls: ['https://placehold.co/600x400.png'], dataAiHint: "modern apartment balcony orzo", assignedAgent: "agent_1", description: "Stylish 2-bedroom apartment with smart features in Orozo.", branchId: 'branch_abuja' },
  { id: 'KUJE-PLOT-77', name: "Residential Plot in Kuje", location: 'Kuje', estateName: 'Kuje Green Acres', propertyType: 'Plot', status: 'for sale', price: 12000000, size: 550, accessibilityFeatures: [], imageUrls: ['https://placehold.co/600x400.png'], dataAiHint: "empty land plot kuje", assignedAgent: "agent_2", description: "Well-located residential plot in Kuje, ready for development.", branchId: 'branch_ph' },
  { id: 'KAT-HILL-VILLA-01', name: "Hilltop View Villa", location: 'Katampe Hilltop', estateName: 'Hillcrest Villa', propertyType: 'Villa', status: 'available', price: 250000000, size: 750, bedrooms: 5, accessibilityFeatures: ['Smart IoT', 'Power Supply', 'Tennis Gate'], imageUrls: ['https://placehold.co/600x400.png'], dataAiHint: "hilltop villa panoramic katampe", assignedAgent: "agent_3", description: "Stunning 5-bedroom villa with panoramic views from Katampe Hilltop.", branchId: 'branch_lagos' },
  { id: 'DMC-PLOT-C101', name: "Dan Mama City Plot C101", location: 'Dan mama City', estateName: 'Dan Mama City', propertyType: 'Plot', status: 'available', price: 25000000, size: 500, description: "Standard plot in Zone C of Dan Mama City.", documents: [{type: 'Layout', link: '#mock-layout-dmc-c101'}], branchId: 'branch_abuja'},
  { id: 'DMC-DUPLEX-A5', name: "Dan Mama City Duplex A5", location: 'Dan mama City', estateName: 'Dan Mama City', propertyType: 'Duplex', status: 'for sale', price: 95000000, size: 400, bedrooms: 5, description: "Elegant 5-bedroom duplex in Dan Mama City.", imageUrls: ['https://placehold.co/600x400.png?text=DMC+Duplex'], dataAiHint: "duplex house dan mama city", branchId: 'branch_abuja' },
  { id: 'KAT-EXT-PLOT-22', name: "Katampe Ext. Serviced Plot", location: 'Katampe Extension', estateName: 'Katampe Extension', propertyType: 'Plot', status: 'available', price: 30000000, size: 500, description: "Serviced plot in a prime Katampe Extension location.", imageUrls: ['https://placehold.co/600x400.png?text=Katampe+Plot'], dataAiHint: "serviced land plot katampe", branchId: 'branch_ph' },
];

export type PlotStatusLegacy = 'available' | 'sold' | 'reserved';
export interface PlotLegacy {
  id: string;
  status: PlotStatusLegacy;
  zone: string;
  size: number;
}
export const plotsMockData: PlotLegacy[] = [
  { id: 'A-1', status: 'sold', zone: 'A', size: 500 },
  { id: 'A-2', status: 'available', zone: 'A', size: 450 },
  { id: 'A-3', status: 'reserved', zone: 'A', size: 550 },
  { id: 'B-1', status: 'available', zone: 'B', size: 600 },
  { id: 'B-2', status: 'sold', zone: 'B', size: 580 },
  ...Array.from({ length: 20 }, (_, i) => ({
    id: `C-${i + 1}`,
    status: (['available', 'sold', 'reserved'] as PlotStatusLegacy[])[Math.floor(Math.random() * 3)],
    zone: 'C',
    size: Math.floor(Math.random() * 200) + 400,
  }))
];

export type TaskStatus = 'Pending' | 'In Progress' | 'Completed' | 'Blocked';
export interface Task {
  id: string;
  title: string;
  assignedTo?: string;
  dueDate: string;
  status: TaskStatus;
  priority: 'Low' | 'Medium' | 'High';
  description?: string;
  progress?: number;
}

export interface Project {
  id: string;
  name: string;
  location: string;
  totalPlots: number;
  availablePlots: number;
  soldPlots: number;
  description?: string;
  imageUrl?: string;
  dataAiHint?: string;
  tasks?: Task[];
  status?: 'Planning' | 'Development' | 'Selling' | 'Completed' | 'On Hold';
  departmentTags?: ('IT' | 'Legal' | 'Marketing')[];
  branchId: string; // <-- ADDED
}

export const projectsMockData: Project[] = [
  {
    id: 'proj_1', name: "ROME APARTMENT", location: "Katampe Extension", totalPlots: 50, availablePlots: 20, soldPlots: 30, status: 'Selling', imageUrl: 'https://placehold.co/300x200.png?text=ROME+APT', dataAiHint: 'apartment building modern katampe',
    tasks: [{id: 'task_rome_1', title: 'Finalize landscaping', dueDate: '2024-09-15', status: 'In Progress', priority: 'High', progress: 60}],
    departmentTags: ['Marketing'], branchId: 'branch_abuja'
  },
  {
    id: 'proj_2', name: "Boulevard Estate", location: "Idu", totalPlots: 100, availablePlots: 60, soldPlots: 40, status: 'Development', imageUrl: 'https://placehold.co/300x200.png?text=BOULEVARD', dataAiHint: 'estate development idu',
    tasks: [{id: 'task_bvd_1', title: 'Install main gate', dueDate: '2024-08-30', status: 'Pending', priority: 'Medium', progress: 10}],
    departmentTags: ['Marketing'], branchId: 'branch_abuja'
  },
  { id: 'proj_3', name: "Elm Vila", location: "Kuje", totalPlots: 30, availablePlots: 15, soldPlots: 15, status: 'Completed', imageUrl: 'https://placehold.co/300x200.png?text=ELM+VILA', dataAiHint: 'luxury villa kuje', branchId: 'branch_ph'},
  { id: 'proj_4', name: "Orozo Site", location: "Orozo", totalPlots: 200, availablePlots: 150, soldPlots: 50, status: 'Planning', imageUrl: 'https://placehold.co/300x200.png?text=OROZO+SITE', dataAiHint: 'land plot orozon fct abuja', branchId: 'branch_abuja'},
  { id: 'proj_5', name: "Hillcrest Villa", location: "Katampe Hilltop", totalPlots: 20, availablePlots: 5, soldPlots: 15, status: 'Selling', imageUrl: 'https://placehold.co/300x200.png?text=HILLCREST', dataAiHint: 'hilltop houses katampe', branchId: 'branch_lagos'},
  {
    id: 'proj_6', name: "Dan mama City", location: "Dan mama City", totalPlots: 500, availablePlots: 250, soldPlots: 250, status: 'Development', imageUrl: 'https://placehold.co/300x200.png?text=DANMAMA+CITY', dataAiHint: 'city skyline development project',
    tasks: [{id: 'task_dmc_1', title: 'Road network phase 1', dueDate: '2024-10-30', status: 'In Progress', priority: 'High', progress: 40}],
    branchId: 'branch_abuja'
  },
  { id: 'proj_7', name: "Zam Zam Apartment", location: "Unknown", totalPlots: 40, availablePlots: 10, soldPlots: 30, status: 'Completed', imageUrl: 'https://placehold.co/300x200.png?text=ZAM+ZAM', dataAiHint: 'modern apartment complex zamzam', branchId: 'branch_lagos'},
  {
    id: 'proj_8', name: "Hasiyas Court", location: "Guzape 2", totalPlots: 25, availablePlots: 10, soldPlots: 15, status: 'Selling', imageUrl: 'https://placehold.co/300x200.png?text=HASIYAS+COURT', dataAiHint: 'courtyard homes guzape',
    departmentTags: ['Marketing'], branchId: 'branch_lagos'
  },
  {
    id: 'proj_it_1', name: "CRM Upgrade", location: "Head Office", totalPlots: 0, availablePlots: 0, soldPlots: 0, status: 'Development', imageUrl: 'https://placehold.co/300x200.png?text=CRM+UPGRADE', dataAiHint: 'software interface computer',
    tasks: [
        {id: 'task_crm_1', title: 'Migrate client data', dueDate: '2024-09-01', status: 'In Progress', priority: 'High', progress: 75, assignedTo: 'Diana Developer'},
        {id: 'task_crm_2', title: 'Test new features', dueDate: '2024-09-15', status: 'Pending', priority: 'Medium', progress: 0, assignedTo: 'IT Support Person'}
    ],
    departmentTags: ['IT'], branchId: 'branch_abuja'
  },
  {
    id: 'proj_legal_1', name: "Land Title Perfection - Zone C", location: "Zone C", totalPlots: 0, availablePlots: 0, soldPlots: 0, status: 'Planning', imageUrl: 'https://placehold.co/300x200.png?text=LEGAL+PROJECT', dataAiHint: 'legal documents folder',
    tasks: [
        {id: 'task_legal_1', title: 'File survey plans', dueDate: '2024-08-20', status: 'Completed', priority: 'High', progress: 100, assignedTo: 'Laura Legal'},
        {id: 'task_legal_2', title: 'Follow up with AGIS', dueDate: '2024-09-05', status: 'In Progress', priority: 'Medium', progress: 30, assignedTo: 'Michael Solicitor'}
    ],
    departmentTags: ['Legal'], branchId: 'branch_abuja'
  },
];

export const revenueMockData: ChartData<'line'> = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  datasets: [
    {
      label: 'Monthly Revenue (NGN)',
      data: [65, 59, 80, 81, 95, 105, 120, 115, 130, 145, 150, 170],
      fill: true,
      borderColor: 'hsl(var(--primary))',
      backgroundColor: 'hsla(var(--primary-hsl), 0.2)',
      tension: 0.1,
      pointBackgroundColor: 'hsl(var(--primary))',
      pointBorderColor: 'hsl(var(--background))',
      pointHoverBackgroundColor: 'hsl(var(--background))',
      pointHoverBorderColor: 'hsl(var(--primary))',
    },
  ],
};

export const forecastMockData = {
  nextMonthRevenue: 19500000,
  demandIncreasePercent: 8,
  notes: "Based on current market trends and recent sales velocity.",
};

export type AgentStatus = 'Online' | 'Offline' | 'Busy';
export interface Agent {
  id: string;
  name: string;
  designation: string;
  status: AgentStatus;
  completedSales: number;
  totalSalesValue: number;
  upcomingAppointments: number;
  avatarUrl?: string;
  efficiencyScore?: number;
}
export const agentsMockData: Agent[] = [
  { id: 'agent_1', name: "Alice Smith", designation: "Senior Agent", status: 'Online', completedSales: 15, totalSalesValue: 120000000, upcomingAppointments: 3, avatarUrl: `https://placehold.co/100x100.png?text=AS`, efficiencyScore: 88 },
  { id: 'agent_2', name: "Bob Johnson", designation: "Junior Agent", status: 'Offline', completedSales: 8, totalSalesValue: 65000000, upcomingAppointments: 1, avatarUrl: `https://placehold.co/100x100.png?text=BJ`, efficiencyScore: 75 },
  { id: 'agent_3', name: "Clara Lee", designation: "Team Lead", status: 'Busy', completedSales: 20, totalSalesValue: 180000000, upcomingAppointments: 5, avatarUrl: `https://placehold.co/100x100.png?text=CL`, efficiencyScore: 92 },
  { id: 'agent_4', name: "David Kim", designation: "Sales Agent", status: 'Online', completedSales: 12, totalSalesValue: 95000000, upcomingAppointments: 2, avatarUrl: `https://placehold.co/100x100.png?text=DK`, efficiencyScore: 85 },
  { id: 'agent_5', name: "Eva Green", designation: "Sales Consultant", status: 'Online', completedSales: 10, totalSalesValue: 78000000, upcomingAppointments: 4, avatarUrl: `https://placehold.co/100x100.png?text=EG`, efficiencyScore: 80 },
];


export interface TourBooking {
  id: string;
  clientName: string;
  agentId: string;
  estateName?: string;
  date: Date;
  plotId: string;
  status?: 'Pending' | 'Confirmed' | 'Cancelled' | 'VIP';
}
export const toursMockData: TourBooking[] = [
  { id: 'tour_1', clientName: 'David Client', agentId: 'agent_1', date: new Date(new Date().setDate(new Date().getDate() + 1)), plotId: 'KAT-EXT-DUP-01', estateName: 'Katampe Extension', status: 'Confirmed' },
  { id: 'tour_2', clientName: 'Eve Prospect', agentId: 'agent_3', date: new Date(new Date().setDate(new Date().getDate() + 1)), plotId: 'IDU-BUNG-05', estateName: 'Idu', status: 'Pending' },
  { id: 'tour_3', clientName: 'Frank Buyer', agentId: 'agent_1', date: new Date(new Date().setDate(new Date().getDate() + 2)), plotId: 'GUZ-VILLA-02', estateName: 'Guzape 2', status: 'VIP' },
  { id: 'tour_4', clientName: 'Grace Lead', agentId: 'agent_4', date: new Date(new Date().setDate(new Date().getDate())), plotId: 'ORO-APT-12B', estateName: 'Orozo', status: 'Confirmed' },
  { id: 'tour_5', clientName: 'Henry Investor', agentId: 'agent_5', date: new Date(new Date().setDate(new Date().getDate() + 3)), plotId: 'KUJE-PLOT-77', estateName: 'Kuje', status: 'Pending' },
];

export type AlertType = 'Urgent' | 'Warning' | 'Info' | 'Success' | 'Low Inventory' | 'Missed Tour' | 'High-Value Inquiry';
export interface Alert {
  id: string;
  type: AlertType;
  message: string;
  timestamp: Date;
  read: boolean;
}
export const alertsMockData: Alert[] = [
  { id: 'alert_1', type: 'Urgent', message: "Power outage reported in Zone C, Dan Mama City.", timestamp: new Date(Date.now() - 1 * 3600000), read: false },
  { id: 'alert_2', type: 'Low Inventory', message: "Only 3 plots left in Katampe Extension Phase 1.", timestamp: new Date(Date.now() - 2 * 3600000), read: false },
  { id: 'alert_3', type: 'Info', message: "Monthly sales target exceeded by 15%.", timestamp: new Date(Date.now() - 20 * 3600000), read: true },
  { id: 'alert_4', type: 'Success', message: "Agent Clara Lee closed a ₦75M deal for Hillcrest Villa.", timestamp: new Date(Date.now() - 48 * 3600000), read: true },
  { id: 'alert_5', type: 'High-Value Inquiry', message: "New inquiry from 'info@mega.corp' for multiple plots.", timestamp: new Date(Date.now() - 30 * 60000), read: false },
  { id: 'alert_6', type: 'Missed Tour', message: "Agent Bob Johnson missed scheduled tour with Client X for Plot B-2. Client rescheduled.", timestamp: new Date(Date.now() - 5 * 3600000), read: false },
];


export type EmployeeStatus = 'Active' | 'On Leave' | 'Terminated';
export interface Employee {
  id: string;
  name: string;
  role: string;
  status: EmployeeStatus;
  avatar?: string;
  department: string;
  email: string;
  phone: string;
  joinDate: string;
  salary: number;
  responsibilities?: string[];
  branchId: string; // <-- ADDED
}
export const employeesMockData: Employee[] = [
    { id: 'emp_1', name: 'Alice Smith', role: 'Senior Agent', status: 'Active', avatar: `https://placehold.co/100x100.png?text=AS`, department: 'Sales', email: 'alice.s@danmama.com', phone: '08012345678', joinDate: '2020-03-15', salary: 350000, responsibilities: ['Client acquisition', 'Property tours', 'Closing sales'], branchId: 'branch_abuja' },
    { id: 'emp_2', name: 'Bob Johnson', role: 'Junior Agent', status: 'Active', avatar: `https://placehold.co/100x100.png?text=BJ`, department: 'Sales', email: 'bob.j@danmama.com', phone: '08098765432', joinDate: '2022-08-01', salary: 200000, responsibilities: ['Lead follow-up', 'Assisting senior agents'], branchId: 'branch_lagos' },
    { id: 'emp_3', name: 'Clara Lee', role: 'Team Lead', status: 'Active', avatar: `https://placehold.co/100x100.png?text=CL`, department: 'Sales', email: 'clara.l@danmama.com', phone: '08011112222', joinDate: '2019-01-10', salary: 500000, responsibilities: ['Managing sales team', 'Sales strategy', 'High-value client relations'], branchId: 'branch_lagos' },
    { id: 'emp_4', name: 'Diana Developer', role: 'IT Specialist', status: 'Active', avatar: `https://placehold.co/100x100.png?text=DD`, department: 'IT', email: 'diana.d@danmama.com', phone: '08022223333', joinDate: '2021-05-20', salary: 400000, responsibilities: ['CRM management', 'Website maintenance', 'Technical support'], branchId: 'branch_abuja' },
    { id: 'emp_5', name: 'Laura Legal', role: 'Legal Counsel', status: 'Active', avatar: `https://placehold.co/100x100.png?text=LL`, department: 'Legal', email: 'laura.l@danmama.com', phone: '08033334444', joinDate: '2020-11-01', salary: 450000, responsibilities: ['Contract drafting', 'Legal advisory', 'Compliance'], branchId: 'branch_abuja' },
    { id: 'emp_6', name: 'Mark Marketing', role: 'Marketing Manager', status: 'Active', avatar: `https://placehold.co/100x100.png?text=MM`, department: 'Marketing', email: 'mark.m@danmama.com', phone: '08044445555', joinDate: '2021-02-15', salary: 420000, responsibilities: ['Campaign management', 'Social media strategy', 'Market research'], branchId: 'branch_ph' },
    { id: 'admin_1', name: 'Admin User', role: 'Admin', status: 'Active', avatar: `https://placehold.co/100x100.png?text=AU`, department: 'Administration', email: 'admin@danmama.com', phone: '08055556666', joinDate: '2018-01-01', salary: 380000, responsibilities: ['Overseeing operations', 'User management'], branchId: 'branch_abuja' },
    { id: 'emp_it_support', name: 'IT Support Person', role: 'IT Support Specialist', status: 'Active', avatar: 'https://placehold.co/100x100.png?text=IS', department: 'IT', email: 'support.it@danmama.com', phone: '08055556677', joinDate: '2023-01-15', salary: 300000, responsibilities: ['User support', 'Troubleshooting', 'Hardware setup'], branchId: 'branch_lagos' },
    { id: 'emp_michael_solicitor', name: 'Michael Solicitor', role: 'Solicitor', status: 'Active', avatar: 'https://placehold.co/100x100.png?text=MS', department: 'Legal', email: 'michael.s@danmama.com', phone: '08055556688', joinDate: '2022-06-01', salary: 430000, responsibilities: ['Documentation review', 'Case management'], branchId: 'branch_ph' },
    { id: 'emp_8', name: 'Terminated Employee', role: 'Staff', status: 'Terminated', avatar: 'https://placehold.co/100x100.png?text=TE', department: 'Operations', email: 'terminated@danmama.com', phone: '08066667777', joinDate: '2022-01-01', salary: 150000, responsibilities: [], branchId: 'branch_abuja' },
    { id: 'eng_samuel_a', name: "Engr. Samuel Adekunle", role: "Engineer", status: 'Active', department: "Engineering", email: "samuel.a@danmama.com", phone: "08077778888", joinDate: "2021-07-01", salary: 480000, responsibilities: ["Site supervision", "Quality control", "Structural design review"], avatar: `https://placehold.co/100x100.png?text=SA`, branchId: 'branch_abuja' },
    { id: 'eng_binta_b', name: "Engr. Binta Bello", role: "Engineer", status: 'Active', department: "Construction Services", email: "binta.b@danmama.com", phone: "08088889999", joinDate: "2020-05-10", salary: 520000, responsibilities: ["Project planning", "Material estimation", "Client liaison for technical matters"], avatar: `https://placehold.co/100x100.png?text=BB`, branchId: 'branch_lagos' },
];

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  timestamp: Date;
}
export const mockAttendanceData: AttendanceRecord[] = [
    { id: 'att_1', employeeId: 'emp_1', employeeName: 'Alice Smith', department: 'Sales', timestamp: new Date(new Date().setHours(8, 55, 0, 0)) },
    { id: 'att_2', employeeId: 'emp_4', employeeName: 'Diana Developer', department: 'IT', timestamp: new Date(new Date().setHours(9, 5, 0, 0)) },
    { id: 'att_3', employeeId: 'emp_5', employeeName: 'Laura Legal', department: 'Legal', timestamp: new Date(new Date().setHours(8, 45, 0, 0)) },
    { id: 'att_4', employeeId: 'emp_1', employeeName: 'Alice Smith', department: 'Sales', timestamp: new Date(new Date(new Date().setDate(new Date().getDate() -1)).setHours(9, 0, 0, 0)) },
    { id: 'att_5', employeeId: 'emp_6', employeeName: 'Mark Marketing', department: 'Marketing', timestamp: new Date(new Date().setHours(9, 15, 0, 0)) },
    { id: 'att_eng_1', employeeId: 'eng_samuel_a', employeeName: 'Engr. Samuel Adekunle', department: 'Engineering', timestamp: new Date(new Date().setHours(8, 30, 0, 0)) },
    { id: 'att_eng_2', employeeId: 'eng_binta_b', employeeName: 'Engr. Binta Bello', department: 'Construction Services', timestamp: new Date(new Date(new Date().setDate(new Date().getDate() -1)).setHours(9, 10, 0, 0)) },
];

export type SiteInspectionStatus = 'Scheduled' | 'Pending Report' | 'Completed' | 'Cancelled';
export interface SiteInspection {
  id: string;
  projectId: string;
  projectName: string;
  assignedStaffId: string;
  assignedStaffName: string;
  inspectionDate: string;
  status: SiteInspectionStatus;
  reportNotes?: string;
  reportLink?: string;
}
export const siteInspectionsMockData: SiteInspection[] = [
  { id: 'insp_1', projectId: 'proj_1', projectName: 'ROME APARTMENT', assignedStaffId: 'emp_1', assignedStaffName: 'Alice Smith', inspectionDate: '2024-08-10', status: 'Scheduled' },
  { id: 'insp_2', projectId: 'proj_2', projectName: 'Boulevard Estate', assignedStaffId: 'eng_samuel_a', assignedStaffName: 'Engr. Samuel Adekunle', inspectionDate: '2024-08-12', status: 'Pending Report' },
  { id: 'insp_3', projectId: 'proj_6', projectName: 'Dan mama City', assignedStaffId: 'eng_binta_b', assignedStaffName: 'Engr. Binta Bello', inspectionDate: '2024-07-28', status: 'Completed', reportNotes: 'Phase 1 infrastructure check completed.', reportLink: '/mock-reports/dmc_phase1.pdf'},
];

export type ClientStatus = 'Active' | 'Prospect' | 'New Lead' | 'Inactive' | 'Churned';
export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  status: ClientStatus;
  lastContact?: string;
  nextAction?: string;
  notes?: string[];
  assignedAgentId?: string;
  segmentTags?: string[];
  preferredEstate?: string;
  purchaseHistoryIds?: string[];
}
export const mockClientsData: Client[] = [
    { id: 'c1', name: 'Musa Ahmed', email: 'musa.a@example.com', phone: '08011223344', avatar: 'https://placehold.co/100x100.png?text=MA', status: 'Active', lastContact: '2024-07-28', nextAction: 'Send deed PDF', notes: ['Interested in Zone A', 'Budget: 20M-25M'], assignedAgentId: 'agent_1', segmentTags: ['Residential', 'VIP'], purchaseHistoryIds: ['sale_1'] },
    { id: 'c2', name: 'Fatima Bello', email: 'fbello@example.net', phone: '08022334455', avatar: 'https://placehold.co/100x100.png?text=FB', status: 'Prospect', lastContact: '2024-07-25', nextAction: 'Follow up on tour feedback', notes: ['Attended tour on 2024-07-20'], assignedAgentId: 'agent_1', segmentTags: ['Residential'] },
    { id: 'c3', name: 'Tunde Cole', email: 'tcole@example.org', phone: '08033445566', avatar: 'https://placehold.co/100x100.png?text=TC', status: 'New Lead', lastContact: '2024-07-30', nextAction: 'Initial Call', notes: ['Inquired about Katampe Extension'], assignedAgentId: 'agent_2', segmentTags: ['Residential', 'Idle'] },
    { id: 'c4', name: 'Aisha Ibrahim', email: 'aisha.i@example.com', phone: '08044556677', avatar: 'https://placehold.co/100x100.png?text=AI', status: 'Inactive', lastContact: '2023-01-10', nextAction: 'Re-engagement campaign', notes: ['Previously interested in Idu plots'], assignedAgentId: 'agent_1', segmentTags: ['Residential', 'Idle'] },
    { id: 'c5', name: 'David Okoro', email: 'david.o@example.biz', phone: '08055667788', avatar: 'https://placehold.co/100x100.png?text=DO', status: 'Prospect', lastContact: '2024-07-29', nextAction: 'Send brochure', notes: ['Commercial interest, Guzape 2'], assignedAgentId: 'agent_3', segmentTags: ['Commercial'] },
];

export const budgetOptions = ['₦5M-₦10M', '₦10M-₦20M', '₦20M-₦50M', '₦50M+'];
export const leadFormLocationOptions = ['Diaspora', 'Nigeria', 'Abuja'];
export const leadFormEstateOptions = ['Dan Mama City', 'Katampe Extension', 'Idu', 'Orozo', 'Kuje', 'Guzape 2', 'Katampe Hilltop', 'Other'];
export const availableTagsForForms = ["Orozo Lead", "Investor Interest", "₦10M–₦20M Budget", "Architecture Request", "VIP Inquiry", "Diaspora Client"];

export interface FormFieldItem {
  id: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'textarea' | 'select';
  placeholder?: string;
  options?: string[];
  required: boolean;
}

const defaultFormFields: FormFieldItem[] = [
  { id: 'name', label: 'Full Name', type: 'text', placeholder: 'e.g., John Doe', required: true },
  { id: 'phone', label: 'Phone Number', type: 'tel', placeholder: 'e.g., 08012345678', required: true },
  { id: 'budget', label: 'Budget Range', type: 'select', options: budgetOptions, placeholder: 'Select your budget', required: false },
  { id: 'message', label: 'Message', type: 'textarea', placeholder: 'Your inquiry or message...', required: false },
];


export interface LeadFormItem {
  id: string;
  name: string;
  fields: FormFieldItem[];
  assignedTags: string[];
}

export const mockLeadForms: LeadFormItem[] = [
  { id: 'form_standard', name: 'Standard Inquiry Form', fields: [...defaultFormFields], assignedTags: ["General Inquiry"] },
  { id: 'form_vip', name: 'VIP Reservation Form', fields: [...defaultFormFields.map(f => f.id === 'budget' ? {...f, required: true} : f)], assignedTags: ["VIP", "High Budget"] },
  { id: 'form_custom_build', name: 'Custom Build Consultation Form', fields: [...defaultFormFields, {id: 'project_details', label: 'Project Details', type: 'textarea', placeholder: 'Tell us about your dream home...', required: true}], assignedTags: ["Custom Build", "Architecture Request"] },
  { id: 'form_diaspora', name: 'Diaspora Investment Form', fields: [...defaultFormFields.map(f => f.id === 'budget' ? {...f, options: ['₦15M–₦30M', '₦30M–₦50M', '₦50M+']} : f)], assignedTags: ["Diaspora"] },
];


export interface LandingPageItem {
  id: string;
  name: string;
  targetAudience: string;
  status: 'Active' | 'Inactive';
  headline: string;
  subheading: string;
  heroImageUrl?: string;
  heroImageHint?: string;
  linkedFormId: string;
  assignedTags: string[];
  ctaText?: string;
}

export const mockLandingPages: LandingPageItem[] = [
  {
    id: 'lp_diaspora',
    name: 'Own Your Abuja Plot From Abroad',
    targetAudience: 'Diaspora Buyers',
    status: 'Active',
    headline: 'Secure Abuja Land Without Flying In',
    subheading: 'From London to New York — own a fully documented plot in Dan Mama City.',
    heroImageUrl: 'https://placehold.co/1200x600.png?text=Abuja+From+Abroad',
    heroImageHint: 'abuja skyline city',
    linkedFormId: 'form_diaspora',
    assignedTags: ['Diaspora', 'Online Buyer', '₦15M–₦30M'],
    ctaText: "Book Free Tour / Request Brochure",
  },
  {
    id: 'lp_luxury',
    name: 'Luxury Lives Here - Katampe',
    targetAudience: 'Executive/Luxury Investors',
    status: 'Inactive',
    headline: 'Katampe Hilltop Wasn’t Built for Average.',
    subheading: 'Hillcrest Villa and Rome Apartments. High-altitude living. IoT Ready.',
    heroImageUrl: 'https://placehold.co/1200x600.png?text=Luxury+Katampe',
    heroImageHint: 'luxury villa modern',
    linkedFormId: 'form_vip',
    assignedTags: ['VIP', '₦50M+', 'Executive', 'Government Buyer', 'Katampe Hilltop'],
    ctaText: "Schedule Exclusive Viewing",
  },
  {
    id: 'lp_hassle_free',
    name: 'Zero Hassle, All-Inclusive Plot',
    targetAudience: 'Cautious Buyers',
    status: 'Active',
    headline: "₦0 Extras. ₦0 Survey Stress. ₦0 'Oga Come Tomorrow.'",
    subheading: 'Everything included — deed, survey, security, and consultation.',
    heroImageUrl: 'https://placehold.co/1200x600.png?text=All-Inclusive+Offer',
    heroImageHint: 'happy family keys',
    linkedFormId: 'form_standard',
    assignedTags: ['First-time Buyer', '₦5M–₦15M', 'Working Class', 'All-Inclusive'],
    ctaText: "Learn More & Secure Your Plot",
  },
  {
    id: 'lp_design_supervise',
    name: 'Design + Supervise My Home Build',
    targetAudience: 'Custom Homebuilders',
    status: 'Inactive',
    headline: 'Build Without Fear — We’ll Help You Every Step.',
    subheading: 'Get a free custom design, plus 2 years of free supervision for your project.',
    heroImageUrl: 'https://placehold.co/1200x600.png?text=Custom+Home+Build',
    heroImageHint: 'architectural blueprint construction',
    linkedFormId: 'form_custom_build',
    assignedTags: ['Architect', 'Builder', 'Self-build', '₦10M–₦25M', 'Custom Design'],
    ctaText: "Start Designing Your Dream",
  },
];


export type LeadStatus = 'New' | 'Contacted' | 'Qualified' | 'Unqualified';
export interface LeadItem {
  id: string;
  name: string;
  phone: string;
  email: string;
  sourcePageName: string;
  segments: string[];
  status: LeadStatus;
  timestamp: Date;
  location?: 'Diaspora' | 'Nigeria' | 'Abuja' | string;
  budget?: string;
  preferredEstate?: string;
  message?: string;
}
export const mockLeads: LeadItem[] = [
  { id: 'lead1', name: 'Adaeze Okoye', phone: '08012345670', email: 'ada.o@example.com', sourcePageName: 'Own Your Abuja Plot From Abroad', segments: ['Diaspora', '₦15M–₦30M', 'Online Buyer'], status: 'New', timestamp: new Date(2024, 6, 1, 10, 30), location: 'Diaspora', budget: '₦20M–₦50M', preferredEstate: 'Dan Mama City', message: 'Interested in payment plans.' },
  { id: 'lead2', name: 'Babatunde Adebayo', phone: '08012345671', email: 'baba.a@example.com', sourcePageName: 'Luxury Lives Here - Katampe', segments: ['VIP', '₦50M+', 'Executive'], status: 'Contacted', timestamp: new Date(2024, 6, 1, 11, 15), location: 'Abuja', budget: '₦50M+', preferredEstate: 'Katampe Hilltop', message: 'Requesting a site visit next week.' },
  { id: 'lead3', name: 'Chinedu Eze', phone: '08012345672', email: 'chin.e@example.com', sourcePageName: 'Zero Hassle, All-Inclusive Plot', segments: ['First-time Buyer', '₦5M–₦15M', 'Working Class'], status: 'Qualified', timestamp: new Date(2024, 5, 30, 14, 0), location: 'Nigeria', budget: '₦10M–₦20M', preferredEstate: 'Orozo', message: 'What is the total package cost?' },
  { id: 'lead4', name: 'Folake Silva', phone: '08012345673', email: 'fola.s@example.com', sourcePageName: 'Own Your Abuja Plot From Abroad', segments: ['Diaspora', '₦15M–₦30M', 'Online Buyer'], status: 'New', timestamp: new Date(2024, 5, 28, 9, 0), location: 'Diaspora', budget: '₦20M–₦50M', preferredEstate: 'Dan Mama City' },
  { id: 'lead5', name: 'Grace Okon', phone: '08012345674', email: 'grace.o@example.com', sourcePageName: 'Design + Supervise My Home Build', segments: ['Custom Design', '₦10M–₦25M'], status: 'New', timestamp: new Date(2024, 5, 29, 16, 45), location: 'Abuja', budget: '₦10M–₦20M', preferredEstate: 'Katampe Extension', message: 'Can I see sample custom designs?' },
];

export const mockCampaignPerformance = {
  totalLeadsThisWeek: 23,
  topPerformingPage: 'Own Your Abuja Plot From Abroad',
  avgEmailOpenRate: 28.5,
  topTagSegment: 'Diaspora',
};

export interface MarketingSegment {
  id: string;
  name: string;
  description: string;
  criteriaSummary: string;
  clientCount: number;
  icon?: IconDefinition;
  colorClass?: string;
  filterTag?: string;
}

export const mockMarketingSegments: MarketingSegment[] = [
  { id: 'seg_diaspora', name: 'Diaspora Prospects', description: 'Leads originating from outside Nigeria.', criteriaSummary: 'Source: Diaspora Form OR Tag: Diaspora', clientCount: 42, icon: faGlobe, filterTag: 'Diaspora', colorClass: 'bg-sky-500' },
  { id: 'seg_vip_katampe', name: 'Katampe VIP Interest', description: 'High-value leads interested in Katampe Hilltop.', criteriaSummary: 'Tags: VIP AND Preferred Estate: Katampe Hilltop', clientCount: 18, icon: faGem, filterTag: 'VIP', colorClass: 'bg-purple-500' },
  { id: 'seg_first_time_orozo', name: 'First-Time Buyers (Orozo)', description: 'Leads identified as first-time buyers interested in Orozo.', criteriaSummary: 'Tags: First-time Buyer AND Preferred Estate: Orozo', clientCount: 67, icon: faHandshake, filterTag: 'First-time Buyer', colorClass: 'bg-emerald-500' },
  { id: 'seg_idle_90_days', name: 'Idle Prospects (90+ Days)', description: 'Leads with no recent interaction in the last 90 days.', criteriaSummary: 'Last Contact > 90 days', clientCount: 33, icon: faUserSlash, filterTag: 'Idle', colorClass: 'bg-slate-500' },
  { id: 'seg_all_leads', name: 'All Captured Leads', description: 'Total leads in the system.', criteriaSummary: 'All', clientCount: mockLeads.length, icon: faUsersCog, filterTag: 'All', colorClass: 'bg-primary' },
  { id: 'seg_campaign_xyz', name: 'XYZ Campaign Responders', description: 'Leads who responded to "XYZ Launch Campaign".', criteriaSummary: 'Source: XYZ Campaign', clientCount: 22, icon: faBullhorn, filterTag: 'XYZ Campaign', colorClass: 'bg-orange-500' },
];


export interface ActivityFeedItem {
  id: string;
  timestamp: Date;
  user: string;
  action: string;
  details: string;
  iconName: IconDefinition;
}

export const ceoActivityFeedMockData: ActivityFeedItem[] = [
  { id: 'act_1', timestamp: new Date(Date.now() - 1 * 3600000), user: 'CEO', action: 'Approved Price Adjustment', details: 'Elm Vila plots increased by 5%', iconName: faEdit },
  { id: 'act_2', timestamp: new Date(Date.now() - 3 * 3600000), user: 'CEO', action: 'Scheduled Call', details: 'With UK Investor (Mr. Adebayo) - Potential ₦50M Deal', iconName: faCalendarCheck },
  { id: 'act_3', timestamp: new Date(Date.now() - 5 * 3600000), user: 'CEO', action: 'Assigned Agent', details: 'Alice Smith to VIP Buyer (Katampe Hilltop Inquiry)', iconName: faUserPlus },
  { id: 'act_4', timestamp: new Date(Date.now() - 24 * 3600000), user: 'CEO', action: 'Reviewed Sales Report', details: 'Q2 sales figures analyzed', iconName: faChartLine },
  { id: 'act_5', timestamp: new Date(Date.now() - 48 * 3600000), user: 'System', action: 'Alert Triggered', details: 'Low inventory for Idu Phase 2 plots', iconName: faExclamationTriangle },
];

export const mockClientDashboardData = {
  clientName: "Musa Adebayo",
  ownedPlotsCount: 2,
  activeProjectsCount: 1,
  nextAppointment: {
    type: "Site Tour",
    title: "Katampe Extension Plot A-12",
    date: "Aug 15, 2024, 2:00 PM",
    agent: "Alice Agent"
  },
  lastSupportMessage: "Your inquiry about fencing has been received..."
};

export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  iconName: IconDefinition;
}

export const mockPropertyTimelineEvents: TimelineEvent[] = [
  { id: 'event1', date: '2023-01-15', title: 'Plot A-12 Purchased', description: 'Initial deposit confirmed.', iconName: faShoppingCart },
  { id: 'event2', date: '2023-03-01', title: 'Survey Completed', description: 'Survey documents received and verified.', iconName: faClipboardCheck },
  { id: 'event3', date: '2023-04-10', title: 'Deed Uploaded', description: 'Deed of Assignment available for download.', iconName: faFilePdf },
  { id: 'event4', date: '2024-07-20', title: 'Site Tour Booked', description: 'Scheduled visit with Alice Agent.', iconName: faCalendarCheck },
  { id: 'event5', date: '2024-08-05', title: 'Maintenance Plan Activated', description: '2-year free maintenance started.', iconName: faTools },
  { id: 'event6', date: '2024-09-01', title: 'Construction Started (Mock)', description: 'Foundation work has begun.', iconName: faHardHat },
];

export interface ClientRecommendation {
    id: string;
    title: string;
    description: string;
    ctaText?: string;
    ctaLink?: string;
}

export const clientRecommendationsMockData: ClientRecommendation[] = [
    { id: 'rec1', title: "Upgrade to Katampe Extension Duplex?", description: "Experience enhanced luxury and space. Special offer for existing clients.", ctaText: "View Offer", ctaLink: "/dashboard/explore-properties?propertyType=Duplex&location=Katampe%20Extension" },
    { id: 'rec2', title: "New Architect Designs Available", description: "Explore our latest modern and traditional building plans.", ctaText: "See Designs", ctaLink: "/dashboard/explore-properties" },
    { id: 'rec3', title: "Promo Expiring in 5 Days!", description: "Your current plot maintenance promo is ending soon. Renew now to save.", ctaText: "Renew Maintenance", ctaLink: "/dashboard/maintenance" },
    { id: 'rec4', title: "Meet Your Assigned Engineer", description: "Engr. Samuel Adekunle is available for consultation on your Zone A plot.", ctaText: "View Engineer Profile", ctaLink: "/dashboard/amenities" },
    { id: 'rec5', title: "Exclusive Investment Opportunity", description: "Early access to our upcoming Guzape Phase 3 plots.", ctaText: "Learn More", ctaLink: "/dashboard/explore-properties?location=Guzape%202"},
];

export type SalesTransactionDocumentStatus = 'Issued' | 'Pending' | 'Uploaded';
export interface SalesTransactionDocument {
    type: 'Sale Agreement' | 'Payment Receipt' | 'RofO' | 'Final Deed' | 'Offer Letter' | string;
    link: string;
    status: SalesTransactionDocumentStatus;
}
export interface SalesTransaction {
    id: string;
    clientId: string;
    clientName: string;
    propertyId: string;
    propertyName: string;
    estateName: string;
    amountPaid: number;
    totalAmount: number;
    paymentStatus: 'Deposit Paid' | 'Full Payment' | 'Pending Balance' | 'Payment Complete';
    saleDate: string; // YYYY-MM-DD
    agentId: string;
    agentName: string;
    transactionDocuments?: SalesTransactionDocument[];
}

export const mockSalesTransactions: SalesTransaction[] = [
    { id: 'sale_1', clientId: 'c1', clientName: 'Musa Ahmed', propertyId: 'KAT-EXT-DUP-01', propertyName: 'Modern Duplex', estateName: 'Katampe Extension', amountPaid: 85000000, totalAmount: 85000000, paymentStatus: 'Full Payment', saleDate: '2023-10-15', agentId: 'agent_1', agentName: 'Alice Smith', transactionDocuments: [{type: 'Final Deed', link: '#mock-final-deed-kat-01', status: 'Issued'}, {type: 'Payment Receipt', link: '#mock-receipt-kat-01', status: 'Uploaded'}] },
    { id: 'sale_2', clientId: 'c2', clientName: 'Fatima Bello', propertyId: 'IDU-BUNG-05', propertyName: 'Cozy Bungalow', estateName: 'Idu Residential', amountPaid: 20000000, totalAmount: 45000000, paymentStatus: 'Deposit Paid', saleDate: '2024-01-20', agentId: 'agent_2', agentName: 'Bob Johnson', transactionDocuments: [{type: 'Offer Letter', link: '#mock-offer-idu-05', status: 'Issued'}] },
    { id: 'sale_3', clientId: 'c5', clientName: 'David Okoro', propertyId: 'KUJE-PLOT-77', propertyName: 'Residential Plot', estateName: 'Kuje Green Acres', amountPaid: 12000000, totalAmount: 12000000, paymentStatus: 'Payment Complete', saleDate: '2024-03-10', agentId: 'agent_3', agentName: 'Clara Lee', transactionDocuments: [{type: 'Sale Agreement', link: '#mock-agreement-kuje-77', status: 'Uploaded'}]}
];

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'Active' | 'Inactive' | 'Pending';
  avatar?: string;
  department?: string;
  joinDate?: string;
}
export const mockUsers: User[] = employeesMockData.map(emp => ({
    id: emp.id,
    name: emp.name,
    email: emp.email,
    role: emp.role,
    status: emp.status === 'Terminated' ? 'Inactive' : emp.status,
    avatar: emp.avatar,
    department: emp.department,
    joinDate: emp.joinDate,
}));

mockUsers.push(
    { id: 'client_charlie_123', name: "Charlie Client", email: "charlie@client.com", role: "Client", status: 'Active', avatar: `https://placehold.co/100x100.png?text=CC`, department: 'Client Services', joinDate: '2023-01-01' },
    { id: 'ceo_main_001', name: "Mr. CEO", email: "ceo@danmama.com", role: "CEO", status: 'Active', avatar: `https://placehold.co/100x100.png?text=CEO`, department: 'Executive', joinDate: '2015-01-01' }
);


export interface ConstructionStage {
  id: string;
  name: string;
  status: 'Completed' | 'In Progress' | 'Pending' | 'Delayed';
  startDate?: string;
  expectedEndDate?: string;
  actualEndDate?: string;
  notes?: string[];
  photos?: string[];
  icon: IconDefinition;
}
export interface ClientProjectProgress {
  clientId: string;
  projectId: string;
  propertyName: string;
  currentOverallStatus: string;
  estimatedCompletionDate: string;
  progressPercentage: number;
  stages: ConstructionStage[];
  assignedProjectManager: {
    name: string;
    phone: string;
    email: string;
    avatar?: string;
  };
  keyDocuments: {
    name: string;
    link: string;
    type: 'pdf' | 'word' | 'image' | 'other';
    icon?: IconDefinition;
  }[];
  recentUpdates: { date: string; update: string }[];
  proposedAmenities: string[];
  customFeatures: string[];
}


export const mockClientProjectProgressData: ClientProjectProgress[] = [
  {
    clientId: 'c1',
    projectId: 'KAT-EXT-DUP-01-BUILD',
    propertyName: "My Duplex at Katampe Ext (Plot KAT-EXT-DUP-01)",
    currentOverallStatus: "Electrical & Plumbing",
    estimatedCompletionDate: "2024-12-15",
    progressPercentage: 65,
    stages: [
      { id: 'stage1', name: "Foundation", status: 'Completed', startDate: '2024-05-01', actualEndDate: '2024-05-20', notes: ["Soil test passed.", "Foundation laid and cured."], icon: faHardHat, photos: ['https://placehold.co/300x200.png?text=Foundation+1', 'https://placehold.co/300x200.png?text=Foundation+2'] },
      { id: 'stage2', name: "Framing & Superstructure", status: 'Completed', startDate: '2024-05-21', actualEndDate: '2024-06-30', notes: ["Wall structures up.", "Roofing framework complete."], icon: faBuilding, photos: ['https://placehold.co/300x200.png?text=Framing'] },
      { id: 'stage3', name: "Roofing", status: 'Completed', startDate: '2024-07-01', actualEndDate: '2024-07-15', notes: ["Roof tiles installed.", "Waterproofing done."], icon: faHammer },
      { id: 'stage4', name: "Electrical & Plumbing (Rough-in)", status: 'In Progress', startDate: '2024-07-16', expectedEndDate: '2024-08-15', notes: ["Wiring and piping ongoing."], icon: faPlug },
      { id: 'stage5', name: "Interior Finishes (Walls & Ceiling)", status: 'Pending', expectedEndDate: '2024-09-30', icon: faPaintRoller },
      { id: 'stage6', name: "Exterior Finishes & Landscaping", status: 'Pending', expectedEndDate: '2024-10-31', icon: faTreeCity },
      { id: 'stage7', name: "Final Fittings & Cleaning", status: 'Pending', expectedEndDate: '2024-11-30', icon: faTint },
      { id: 'stage8', name: "Handover", status: 'Pending', expectedEndDate: '2024-12-15', icon: faCheck },
    ],
    assignedProjectManager: { name: "Engr. Binta Bello", phone: "08098765432", email: "binta.b@danmama.com", avatar: `https://placehold.co/100x100.png?text=BB` },
    keyDocuments: [
      { name: "Approved Building Plan", link: "#", type: 'pdf', icon: faFilePdf },
      { name: "Structural Drawings", link: "#", type: 'pdf', icon: faFilePdf },
      { name: "Site Handover Certificate", link: "#", type: 'pdf', icon: faFilePdf },
    ],
    recentUpdates: [
      { date: "2024-07-28", update: "First-fix electrical wiring for ground floor completed." },
      { date: "2024-07-22", update: "Plumbing pipes laid for all bathrooms." },
    ],
    proposedAmenities: ["Smart Home Automation (Basic)", "Solar Power Backup (5kva)", "Borehole & Water Treatment"],
    customFeatures: ["Extended Kitchen Pantry", "Walk-in Closet for Master Bedroom"]
  }
];

export interface LandingService {
  name: string;
  description: string;
  icon: IconDefinition;
}

export const landingPageServices: LandingService[] = [
  { name: "Planning & Design", description: "Expert architectural planning and bespoke interior design services.", icon: faDraftingCompass },
  { name: "Quality Construction", description: "Building your dream home with the highest standards of quality and craftsmanship.", icon: faBuildingUser },
  { name: "Property Sales", description: "Seamless and transparent property acquisition process in prime locations.", icon: faCity },
  { name: "Property Management", description: "Comprehensive management services for your valuable real estate assets.", icon: faKey },
  { name: "Real Estate Consultancy", description: "Strategic advice and insights for your real estate investments.", icon: faUserTie },
  { name: "Smart Home Automation", description: "Cutting-edge IoT solutions for a modern and convenient lifestyle.", icon: faLightbulb },
];

export interface WhyChooseUsPoint {
  title: string;
  description: string;
  icon: IconDefinition;
}

export const whyChooseUsPoints: WhyChooseUsPoint[] = [
  { title: "Trusted & Reliable", description: "Years of experience delivering quality homes and satisfied clients.", icon: faShieldAlt },
  { title: "Prime Locations", description: "Strategically selected locations offering the best lifestyle and investment opportunities.", icon: faMapMarkerAlt },
  { title: "Quality Craftsmanship", description: "Uncompromising commitment to quality materials and construction excellence.", icon: faTrophy },
  { title: "Smart Technology", description: "Integrated smart home features for convenience, security, and efficiency.", icon: faCogs },
  { title: "Client-Centric Approach", description: "We prioritize your needs and ensure a seamless experience from start to finish.", icon: faUsers },
  { title: "Post-Sales Support", description: "Dedicated support including maintenance and property management services.", icon: faThumbsUp },
];

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  title: string;
  avatar?: string;
}

export const mockTestimonials: Testimonial[] = [
  { id: "test1", quote: "Danmama Smart Homes made my dream of owning a property in Abuja a reality. The process was smooth and transparent.", name: "Mrs. Aisha Bello", title: "Homeowner, Katampe Extension", avatar: "https://placehold.co/100x100.png?text=AB" },
  { id: "test2", quote: "The quality of construction and attention to detail is impressive. Truly smart homes for a modern lifestyle.", name: "Mr. Chinedu Okoro", title: "Investor, Guzape II", avatar: "https://placehold.co/100x100.png?text=CO" },
  { id: "test3", quote: "As a diaspora investor, I appreciated their professionalism and clear communication throughout the entire process. Highly recommended!", name: "Dr. Fatima Aliyu", title: "Diaspora Investor (UK)", avatar: "https://placehold.co/100x100.png?text=FA" },
];

export interface EstateProject {
    id: string;
    name: string;
    location: string;
    imageUrl: string;
    dataAiHint: string;
    description: string;
    status: 'Selling Fast' | 'Now Selling' | 'Coming Soon' | 'Sold Out';
    keyFeatures: string[];
}

export const mockEstates: EstateProject[] = [
    {
        id: 'estate_boulevard',
        name: "Boulevard Estate",
        location: "Idu, Abuja",
        imageUrl: "https://placehold.co/600x400.png?text=Boulevard+Estate",
        dataAiHint: "modern estate aerial view idu",
        description: "A serene and secure gated community offering a mix of duplexes and bungalows with modern amenities, perfect for families and professionals seeking a blend of comfort and convenience in the rapidly developing Idu industrial area.",
        status: 'Now Selling',
        keyFeatures: ["Gated Community", "24/7 Security", "Recreational Areas", "Good Road Network", "Proximity to Idu Train Station"]
    },
    {
        id: 'estate_danmama_city',
        name: "Dan Mama City",
        location: "Orozo, Abuja",
        imageUrl: "https://placehold.co/600x400.png?text=Dan+Mama+City",
        dataAiHint: "large housing estate masterplan orazo",
        description: "Our flagship smart city project featuring diverse housing options, commercial zones, educational facilities, and extensive green spaces. Designed for a holistic and sustainable lifestyle.",
        status: 'Selling Fast',
        keyFeatures: ["Smart City Infrastructure", "Mixed-Use Development", "Eco-Friendly Design", "Schools & Healthcare Nearby", "Shopping Malls"]
    },
    {
        id: 'estate_elm_vila',
        name: "Elm Vila",
        location: "Kuje, Abuja",
        imageUrl: "https://placehold.co/600x400.png?text=Elm+Vila",
        dataAiHint: "luxury villas rendering kuje",
        description: "Exclusive villas offering privacy, luxury, and bespoke designs in a tranquil environment away from the city's hustle. Ideal for discerning individuals seeking a premium lifestyle.",
        status: 'Now Selling',
        keyFeatures: ["Spacious Villas (500sqm+ Plots)", "Customizable Interiors", "Private Gardens & Optional Pool", "Serene Environment", "Dedicated Facility Management"]
    },
    {
        id: 'estate_hasiyas_court',
        name: "Hasiyas Court",
        location: "Guzape 2",
        imageUrl: "https://placehold.co/600x400.png?text=Hasiyas+Court",
        dataAiHint: "contemporary townhouses guzape",
        description: "Elegant townhouses and apartments in the prestigious Guzape district, known for its scenic views and upscale living. Offers a blend of sophistication and modern comfort.",
        status: 'Coming Soon',
        keyFeatures: ["Prime Guzape Location", "Modern Architecture", "Luxury Finishes", "Excellent Views of the City", "Close to Asokoro & Maitama"]
    },
    {
        id: 'estate_hillcrest',
        name: "Hillcrest Villa",
        location: "Katampe Hilltop, Abuja",
        imageUrl: "https://placehold.co/600x400.png?text=Hillcrest+Villa",
        dataAiHint: "hilltop luxury homes abuja katampe",
        description: "Premium villas with breathtaking panoramic views from Katampe Hilltop, offering unparalleled luxury, exclusivity, and state-of-the-art smart home technology.",
        status: 'Selling Fast',
        keyFeatures: ["Panoramic City Views", "Exclusive Gated Community", "High-End Smart Features", "Top-Tier Security", "Infinity Pool Options"]
    },
    {
        id: 'estate_rome_apartments',
        name: "Rome Apartments",
        location: "Katampe Extension, Abuja",
        imageUrl: "https://placehold.co/600x400.png?text=Rome+Apartments",
        dataAiHint: "modern apartment complex katampe extension",
        description: "Sophisticated apartments in Katampe Extension, designed for modern urban living with convenience and style. Features contemporary finishes and access to key amenities.",
        status: 'Now Selling',
        keyFeatures: ["Contemporary Design", "Strategic Location near City Center", "Flexible Payment Plans", "Community Amenities (Gym, Lounge)", "Elevator Access"]
    }
];


export const estateFacilities: WhyChooseUsPoint[] = [ // Reusing WhyChooseUsPoint for structure consistency
  { title: "24/7 Power Supply", description: "Uninterrupted electricity for your comfort and convenience.", icon: faPlug },
  { title: "IoT-Integrated Homes", description: "Smart home technology for enhanced living and security.", icon: faLightbulb },
  { title: "High-Security Entry", description: "Advanced security systems and personnel for your peace of mind.", icon: faShieldAlt },
  { title: "Recreational Facilities", description: "Including tennis courts, parks, and play areas for all ages.", icon: faUsersCog },
  { title: "Fully Fenced Plots", description: "Clearly demarcated and secured plots of land.", icon: faLandmark },
  { title: "Allocation Paper (AMAC / R of O)", description: "AMAC or AGIS recognized R of O for secure land ownership.", icon: faFileContract },
  { title: "2 Years Security + Maintenance", description: "Complimentary security and estate maintenance for two years.", icon: faCalendarCheck },
  { title: "Free Architectural Design", description: "Professional architectural design services for your dream home.", icon: faDraftingCompass }
];

export const promoOffers = [
    "Free Architectural Design for first 10 buyers",
    "Zero Hidden Charges on all Plot Purchases",
    "1 Year Free Property Management Consultation",
    "Exclusive Access to Premium Client Portal Features"
];

export interface ConstructionService {
    title: string;
    description: string;
    icon: IconDefinition;
}

export const constructionServicesList: ConstructionService[] = [
    { title: "General Contracting", description: "Comprehensive project management from start to finish.", icon: faTools },
    { title: "Renovation & Remodeling", description: "Transforming existing spaces to meet modern standards.", icon: faWrench },
    { title: "Concrete & Masonry Work", description: "Solid foundations and structural work by experts.", icon: faHammer },
    { title: "Roofing Services", description: "Durable and aesthetic roofing solutions for all types of buildings.", icon: faScrewdriver },
    { title: "Plumbing & Electrical", description: "Safe and efficient installation of essential utilities.", icon: faPlug },
    { title: "Excavation & Site Prep", description: "Preparing your land for successful construction.", icon: faHardHat },
];

export interface ConstructionProject {
    id: string;
    name: string;
    location: string;
    status: 'Completed' | 'Ongoing';
    imageUrl: string;
    dataAiHint: string;
    detailedDescription: string;
    servicesProvided: string[];
    clientName?: string;
    startDate?: string;
    completionDate?: string;
    galleryImages?: string[];
}

export const constructionProjectsPortfolio: ConstructionProject[] = [
    {
        id: 'cp1', name: "Luxury Duplex Build - Asokoro", location: "Asokoro, Abuja", status: 'Completed',
        imageUrl: 'https://placehold.co/600x400.png?text=Asokoro+Duplex+Main', dataAiHint: "luxury duplex asokoro",
        detailedDescription: "Construction of a high-end 5-bedroom duplex in Asokoro, featuring smart home integration, premium finishes, and a landscaped garden. Project completed on time and within budget.",
        servicesProvided: ["General Contracting", "Smart Home Integration", "Interior Finishing", "Landscaping"],
        clientName: "Chief Adebayo", startDate: "2022-03-01", completionDate: "2023-05-15",
        galleryImages: [
            'https://placehold.co/600x400.png?text=Asokoro+Interior',
            'https://placehold.co/600x400.png?text=Asokoro+Garden',
            'https://placehold.co/600x400.png?text=Asokoro+Exterior+Side'
        ]
    },
    {
        id: 'cp2', name: "Wuse II Commercial Plaza Reno", location: "Wuse II, Abuja", status: 'Ongoing',
        imageUrl: 'https://placehold.co/600x400.png?text=Wuse+Plaza+Reno+Main', dataAiHint: "commercial plaza renovation wuse",
        detailedDescription: "Complete renovation and modernization of a 3-story commercial plaza in Wuse II. Includes facade upgrade, interior restructuring, and MEP systems overhaul. Expected completion Q4 2024.",
        servicesProvided: ["Renovation & Remodeling", "Structural Assessment", "MEP Systems Upgrade", "Facade Design"],
        clientName: "Wuse Business Group", startDate: "2023-11-01",
        galleryImages: [
            'https://placehold.co/600x400.png?text=Wuse+Plaza+Progress+1',
            'https://placehold.co/600x400.png?text=Wuse+Plaza+Interior+Work'
        ]
    },
    {
        id: 'cp3', name: "Lugbe Residential Estate Infra", location: "Lugbe, Abuja", status: 'Completed',
        imageUrl: 'https://placehold.co/600x400.png?text=Lugbe+Infra+Main', dataAiHint: "estate infrastructure lugbe roads",
        detailedDescription: "Development of essential infrastructure for a new residential estate in Lugbe, including road networks, drainage systems, and perimeter fencing for 150 plots.",
        servicesProvided: ["Excavation & Site Prep", "Road Construction", "Drainage Systems", "Perimeter Fencing"],
        clientName: "Lugbe Community Developers", startDate: "2021-08-01", completionDate: "2022-12-20",
        galleryImages: []
    },
    {
        id: 'cp4', name: "Maitama Custom Villa", location: "Maitama, Abuja", status: 'Ongoing',
        imageUrl: 'https://placehold.co/600x400.png?text=Maitama+Villa+Main', dataAiHint: "custom villa maitama construction site",
        detailedDescription: "Bespoke construction of a 7-bedroom luxury villa in Maitama, tailored to client's specific architectural design and high-end material choices. Project includes a basement cinema and rooftop terrace.",
        servicesProvided: ["Custom Home Building", "Concrete & Masonry Work", "Roofing Services", "Plumbing & Electrical"],
        clientName: "Alhaji Danjuma", startDate: "2023-06-10",
        galleryImages: [
            'https://placehold.co/600x400.png?text=Maitama+Villa+Foundation',
            'https://placehold.co/600x400.png?text=Maitama+Villa+Framing'
        ]
    },
];

export interface WhyChoosePoint {
    title: string;
    description: string;
    icon: IconDefinition;
}
export const whyChooseDanMamaConstruction: WhyChoosePoint[] = [
    { title: "Timely Delivery", description: "We adhere to project timelines without compromising quality.", icon: faClock },
    { title: "Structural Integrity", description: "Building with precision and the highest safety standards.", icon: faBuilding },
    { title: "Transparent Process", description: "Clear communication and regular updates throughout the project.", icon: faHandshake },
    { title: "Professional Engineers", description: "Experienced and certified engineers overseeing every detail.", icon: faUserTie },
    { title: "Certified Documents", description: "All necessary approvals and documentation handled professionally.", icon: faFileContract },
    { title: "Local + Diaspora Clients", description: "Trusted by clients both locally and internationally.", icon: faGlobe },
];

export const constructionWorkTypes = ["New Building Construction", "Major Renovation", "Remodeling", "Site Preparation", "Other"];

export type InquiryStatus = LeadInquiry['status']; // Re-export for clarity if needed elsewhere
export interface LeadInquiry {
  id: string;
  timestamp: Date;
  customerName: string;
  email: string;
  phone: string;
  propertyNameInquired?: string;
  source: 'Contact Form' | 'Landing Page - Diaspora' | 'Landing Page - Luxury' | 'Landing Page - Zero Hassle' | 'Landing Page - Custom Build' | 'Direct Email' | 'Phone Call' | string;
  message?: string;
  status: 'New' | 'Contacted' | 'Qualified' | 'Unqualified' | 'Converted';
  assignedTo?: string;
}

export const mockInquiriesData: LeadInquiry[] = [
  { id: 'inq_1', timestamp: new Date(Date.now() - 86400000 * 1), customerName: 'Ngozi Okonkwo', email: 'ngozi.o@email.com', phone: '08012345679', propertyNameInquired: 'Katampe VIP Offer', source: 'Landing Page - Luxury', message: 'Interested in the 5-bedroom villa options.', status: 'New', assignedTo: 'agent_1' },
  { id: 'inq_2', timestamp: new Date(Date.now() - 86400000 * 2), customerName: 'John Smith', email: 'j.smith@london.co.uk', phone: '+44 20 7946 0958', propertyNameInquired: 'Dan Mama City - Plot', source: 'Landing Page - Diaspora', message: 'What are the payment plans for diaspora clients for a 500sqm plot?', status: 'Contacted', assignedTo: 'agent_3' },
  { id: 'inq_3', timestamp: new Date(Date.now() - 86400000 * 3), customerName: 'Admin Request', email: 'info@danmamasmarthomes.org', phone: '08012345678', source: 'Contact Form', message: 'General inquiry about construction services.', status: 'Qualified' },
  { id: 'inq_4', timestamp: new Date(Date.now() - 86400000 * 0.5), customerName: 'Binta Garba', email: 'b.garba@workmail.com', phone: '09087654321', propertyNameInquired: 'Zero Hassle Plot - Orozo', source: 'Landing Page - Zero Hassle', message: 'Is the survey fee truly included?', status: 'New' },
  { id: 'inq_5', timestamp: new Date(Date.now() - 86400000 * 4), customerName: 'Architectural Firm ABC', email: 'projects@archfirm.ng', phone: '07011223344', propertyNameInquired: 'Custom Home Design', source: 'Landing Page - Custom Build', message: 'Looking to partner for custom home builds in Katampe Extension.', status: 'Contacted', assignedTo: 'emp_1' },
];


export interface EstateDevelopment {
    id: string;
    name: string;
    location: string;
    imageUrl: string;
    dataAiHint: string;
    description: string;
    features: string[];
}

export const mockEstateDevelopments: EstateDevelopment[] = [
    {
        id: 'edev1',
        name: "Dan Mama City Masterplan",
        location: "Orozo, Abuja",
        imageUrl: "https://placehold.co/800x600.png?text=Dan+Mama+City+Masterplan",
        dataAiHint: "estate masterplan aerial view",
        description: "A landmark project creating a fully integrated smart city. Our role involves end-to-end infrastructure development, from road networks and utilities to landscaping and smart grid implementation.",
        features: ["500+ Residential Plots", "Commercial & Retail Zones", "Integrated Road Network", "Smart Grid & Utilities", "Green Parks & Recreation"]
    },
    {
        id: 'edev2',
        name: "Hillcrest Villas Community",
        location: "Katampe Hilltop, Abuja",
        imageUrl: "https://placehold.co/800x600.png?text=Hillcrest+Villas+Community",
        dataAiHint: "luxury villas community",
        description: "An exclusive gated community of luxury villas. We handled the complete construction of 20 bespoke villas, including all shared infrastructure and high-end finishing.",
        features: ["20 Luxury Villas", "High-Security Perimeter", "Clubhouse & Pool", "Advanced Waste Management", "Fiber Optic Connectivity"]
    }
];

export interface SmartBuildingFeature {
    title: string;
    description: string;
    icon: IconDefinition;
    features: string[];
}

export const smartBuildingFeatures: SmartBuildingFeature[] = [
    {
        title: "Smart Authentication & Access",
        description: "Secure, keyless entry solutions for residential and commercial properties, offering convenience and enhanced security.",
        icon: faFingerprint,
        features: ["Biometric & Facial Recognition Entry", "NFC & Smart Card Access", "Remote Door Management", "Guest Access Codes"]
    },
    {
        title: "Energy Management",
        description: "Optimize energy consumption with intelligent systems that learn and adapt to your lifestyle or business needs.",
        icon: faLightbulb,
        features: ["Automated Lighting Control", "Smart Thermostats & HVAC", "Energy Usage Monitoring", "Solar Power Integration"]
    },
    {
        title: "Integrated Security",
        description: "A comprehensive security network that protects your property 24/7, accessible from anywhere in the world.",
        icon: faShieldAlt,
        features: ["Smart CCTV with AI Alerts", "Automated Intrusion Detection", "Smart Smoke & CO2 Alarms", "One-Touch Emergency Response"]
    },
    {
        title: "IoT & Connectivity",
        description: "Build a truly connected environment with a robust network backbone for all your smart devices.",
        icon: faSignal,
        features: ["Central Smart Home Hub", "Voice Assistant Integration", "Automated Blinds & Curtains", "Smart Appliance Control"]
    }
];
