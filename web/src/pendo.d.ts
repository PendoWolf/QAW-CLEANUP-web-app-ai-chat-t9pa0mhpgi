// The Pendo agent, when it is installed on the page. Only the trackAgent API the app uses is typed.
type PendoAgentEventType = "prompt" | "agent_response" | "user_reaction";

interface PendoAgentMetadata {
  agentId: string;
  conversationId: string;
  messageId: string;
  content: string;
  modelUsed?: string;
  suggestedPrompt?: boolean;
  toolsUsed?: string[];
  fileUploaded?: boolean;
}

interface Window {
  pendo?: {
    trackAgent: (eventType: PendoAgentEventType, metadata: PendoAgentMetadata) => void;
  };
}
