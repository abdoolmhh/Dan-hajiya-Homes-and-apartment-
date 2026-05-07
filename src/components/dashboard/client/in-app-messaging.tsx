
'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane, faSpinner } from "@fortawesome/free-solid-svg-icons";
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

// Updated Message interface
interface Message {
  id: string;
  senderId: string; // ID of the user who sent the message
  text: string;
  timestamp: Date; // Keep as Date object for manipulation, convert to string for storage
}

// User info structure
interface UserInfo {
    id: string;
    name: string;
    avatarUrl?: string;
    type: 'client' | 'agent' | 'staff'; // Example types
}

interface InAppMessagingProps {
    currentUser: UserInfo;
    chatPartner: UserInfo;
    chatId: string; // Unique identifier for this chat session, e.g., `client1_agent2`
}

export default function InAppMessaging({ currentUser, chatPartner, chatId }: InAppMessagingProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const getLocalStorageKey = () => `chatHistory_${chatId}`;

  // Load messages from localStorage on mount
  useEffect(() => {
    const storedMessagesRaw = localStorage.getItem(getLocalStorageKey());
    if (storedMessagesRaw) {
      const parsedMessages: Message[] = JSON.parse(storedMessagesRaw).map((msg: any) => ({
        ...msg,
        timestamp: new Date(msg.timestamp), // Convert string timestamp back to Date
      }));
      setMessages(parsedMessages);
    }
  }, [chatId]);

  // Save messages to localStorage whenever they change
  useEffect(() => {
    if (messages.length > 0) { // Only save if there are messages to prevent empty array string
        const messagesToStore = messages.map(msg => ({
            ...msg,
            timestamp: msg.timestamp.toISOString(), // Convert Date to ISO string for storage
        }));
        localStorage.setItem(getLocalStorageKey(), JSON.stringify(messagesToStore));
    } else {
        // Optional: Clear localStorage if messages array becomes empty
        // localStorage.removeItem(getLocalStorageKey());
    }
  }, [messages, chatId]);


  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);


  const handleSendMessage = (e?: React.FormEvent) => {
     if (e) e.preventDefault();
     if (!newMessage.trim()) return;

     setIsLoading(true);
     const messageToSend: Message = {
       id: `msg_${Date.now()}_${currentUser.id}`,
       senderId: currentUser.id,
       text: newMessage,
       timestamp: new Date(),
     };

     // Simulate API call delay before updating UI and localStorage
     setTimeout(() => {
        setMessages(prev => [...prev, messageToSend]);
        setNewMessage('');
        setIsLoading(false);
     }, 500); // Short delay to simulate network
  };

  const getSenderAvatar = (senderId: string) => {
    if (senderId === currentUser.id) return currentUser.avatarUrl;
    if (senderId === chatPartner.id) return chatPartner.avatarUrl;
    return undefined;
  };

  const getSenderName = (senderId: string) => {
    if (senderId === currentUser.id) return currentUser.name;
    if (senderId === chatPartner.id) return chatPartner.name;
    return 'Unknown';
  };

  const getSenderFallback = (senderId: string) => {
    const name = getSenderName(senderId);
    return name.split(' ').map(n => n[0]).join('');
  }

  return (
    <div className="flex flex-col h-full bg-background">
      <ScrollArea className="flex-grow p-4 space-y-4" ref={scrollAreaRef}>
        {messages.map((message) => {
          const isCurrentUserSender = message.senderId === currentUser.id;
          const senderAvatarUrl = isCurrentUserSender ? currentUser.avatarUrl : chatPartner.avatarUrl;
          const senderFallback = isCurrentUserSender ? currentUser.name.split(' ').map(n => n[0]).join('') : chatPartner.name.split(' ').map(n => n[0]).join('');
          
          return (
            <div
              key={message.id}
              className={cn(
                "flex items-end gap-2 w-full",
                isCurrentUserSender ? 'justify-end' : 'justify-start'
              )}
            >
              {!isCurrentUserSender && (
                <Avatar className="h-8 w-8 self-end mb-1">
                  <AvatarImage src={senderAvatarUrl} alt={chatPartner.name} data-ai-hint="chat partner avatar"/>
                  <AvatarFallback>{senderFallback}</AvatarFallback>
                </Avatar>
              )}

              <div
                className={cn(
                  "max-w-[70%] rounded-xl p-3 shadow-sm",
                  isCurrentUserSender
                    ? 'bg-primary text-primary-foreground rounded-br-none'
                    : 'bg-muted text-muted-foreground rounded-bl-none'
                )}
              >
                <p className="text-sm leading-relaxed">{message.text}</p>
                <p className={cn(
                    "text-xs mt-1.5 text-right",
                    isCurrentUserSender ? 'text-primary-foreground/70' : 'text-muted-foreground/80'
                    )}
                  >
                  {format(new Date(message.timestamp), 'HH:mm')}
                </p>
              </div>
              
               {isCurrentUserSender && (
                <div className="h-8 w-8 shrink-0"></div> // Spacer for current user messages
              )}
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </ScrollArea>

      <form onSubmit={handleSendMessage} className="border-t border-border p-3 flex items-center gap-2 bg-card">
        <Input
          type="text"
          placeholder="Type your message..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          className="flex-grow rounded-full px-4 py-2 focus-visible:ring-primary"
          disabled={isLoading}
          aria-label="Chat message input"
        />
        <Button type="submit" size="icon" className="rounded-full" disabled={isLoading || !newMessage.trim()}>
           {isLoading ? <FontAwesomeIcon icon={faSpinner} className="animate-spin" /> : <FontAwesomeIcon icon={faPaperPlane} />}
           <span className="sr-only">Send Message</span>
        </Button>
      </form>
    </div>
  );
}
