
'use client';

import { Suspense } from 'react'; // Import Suspense
import { useSearchParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import InAppMessaging from "@/components/dashboard/client/in-app-messaging"; 
import { agentsMockData, Agent } from '@/lib/mock-data'; // Import agentsMockData and Agent type

// Define UserInfo type (can be moved to a shared types file if used elsewhere)
interface UserInfo {
    id: string;
    name: string;
    avatarUrl?: string;
    type: 'client' | 'agent' | 'staff'; // 'staff' can represent CEO or other internal roles
}

// Mock CEO User
const ceoUser: UserInfo = {
  id: 'ceo_main_001',
  name: 'Mr. CEO (You)',
  avatarUrl: `https://placehold.co/100x100.png?text=CEO`,
  type: 'staff',
};

// Default Mock Client User (if no specific context is given)
const defaultClientUser: UserInfo = {
  id: "client_charlie_123",
  name: "Charlie Client (You)",
  avatarUrl: `https://placehold.co/100x100.png?text=CC`,
  type: 'client',
};

// Default Mock Agent (if no partnerId is specified for client context)
const defaultAssignedAgent: UserInfo = {
  name: "Alice Agent",
  id: "agent_1", // Ensure this ID exists in agentsMockData for consistency
  avatarUrl: agentsMockData.find(a => a.id === 'agent_1')?.avatarUrl || `https://placehold.co/100x100.png?text=AA`,
  type: 'agent',
};

function ChatPageContent() {
  const searchParams = useSearchParams();
  const partnerId = searchParams.get('partnerId');
  const currentUserSource = searchParams.get('currentUserSource'); // e.g., 'ceo', 'client'

  let currentUser: UserInfo;
  let chatPartner: UserInfo;

  if (currentUserSource === 'ceo') {
    currentUser = ceoUser;
    // CEO is chatting with an agent specified by partnerId
    const agent = agentsMockData.find(a => a.id === partnerId);
    if (agent) {
      chatPartner = {
        id: agent.id,
        name: agent.name,
        avatarUrl: agent.avatarUrl,
        type: 'agent',
      };
    } else {
      // Fallback if agent not found (should ideally not happen with correct links)
      chatPartner = defaultAssignedAgent; 
      console.warn(`Agent with ID ${partnerId} not found. Defaulting chat partner.`);
    }
  } else { 
    // Default to client context if currentUserSource is not 'ceo' or is missing
    currentUser = defaultClientUser;
    // Client is chatting with an agent, potentially specified by partnerId or a default assigned one
    if (partnerId) {
        const agent = agentsMockData.find(a => a.id === partnerId);
        if (agent) {
             chatPartner = {
                id: agent.id,
                name: agent.name,
                avatarUrl: agent.avatarUrl,
                type: 'agent',
            };
        } else {
            chatPartner = defaultAssignedAgent; // Fallback
            console.warn(`Agent with ID ${partnerId} not found for client. Defaulting chat partner.`);
        }
    } else {
        chatPartner = defaultAssignedAgent; // Client's default assigned agent
    }
  }
  
  // Ensure chatPartner is always defined
  if (!chatPartner) {
      // This case should ideally be handled by redirecting or showing an error message
      // For now, providing a fallback to prevent crashes.
      console.error("Chat partner could not be determined. Using default.")
      chatPartner = defaultAssignedAgent;
  }


  // Construct a unique chat ID (e.g., sorted user IDs)
  const chatParticipants = [currentUser.id, chatPartner.id].sort();
  const chatId = chatParticipants.join('_');


  return (
    <div className="space-y-4 h-full flex flex-col">
      <Card className="flex-shrink-0 shadow-sm">
        <CardHeader className="pb-3 pt-4 px-4">
          <CardTitle className="text-xl">Chat with {chatPartner.name}</CardTitle>
          <CardDescription className="text-sm">Communicate directly with {chatPartner.type === 'agent' ? 'your agent' : chatPartner.name }.</CardDescription>
        </CardHeader>
      </Card>
      <Card className="flex-grow flex flex-col shadow-md overflow-hidden">
        <CardContent className="p-0 flex-grow flex flex-col h-0">
           <InAppMessaging 
              currentUser={currentUser}
              chatPartner={chatPartner}
              chatId={chatId}
           />
        </CardContent>
      </Card>
    </div>
  );
}

export default function ChatPage() {
  return (
    // Suspense is required by Next.js when using useSearchParams in a page component
    <Suspense fallback={<div>Loading chat...</div>}>
      <ChatPageContent />
    </Suspense>
  );
}
