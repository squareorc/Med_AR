import { 
  type User, type InsertUser, 
  type Conversation, type InsertConversation, 
  type Message, type InsertMessage 
} from "@shared/schema";

export interface IStorage {
  // User methods
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Conversation methods
  createConversation(conversation: InsertConversation): Promise<Conversation>;
  getConversation(id: number): Promise<Conversation | undefined>;
  getAllConversations(): Promise<Conversation[]>;
  
  // Message methods
  createMessage(message: InsertMessage): Promise<Message>;
  getMessagesByConversationId(conversationId: number): Promise<Message[]>;
}

// In-memory storage implementation
export class MemStorage implements IStorage {
  private users: User[] = [];
  private conversations: Conversation[] = [];
  private messages: Message[] = [];
  private userId = 1;
  private conversationId = 1;
  private messageId = 1;

  async getUser(id: number): Promise<User | undefined> {
    return this.users.find(user => user.id === id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return this.users.find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const newUser: User = {
      id: this.userId++,
      ...insertUser,
      createdAt: new Date()
    };
    this.users.push(newUser);
    return newUser;
  }

  async createConversation(insertConversation: InsertConversation): Promise<Conversation> {
    const newConversation: Conversation = {
      id: this.conversationId++,
      ...insertConversation,
      createdAt: new Date()
    };
    this.conversations.push(newConversation);
    return newConversation;
  }

  async getConversation(id: number): Promise<Conversation | undefined> {
    return this.conversations.find(conversation => conversation.id === id);
  }

  async getAllConversations(): Promise<Conversation[]> {
    return [...this.conversations];
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const newMessage: Message = {
      id: this.messageId++,
      ...insertMessage,
      timestamp: new Date()
    };
    this.messages.push(newMessage);
    return newMessage;
  }

  async getMessagesByConversationId(conversationId: number): Promise<Message[]> {
    return this.messages
      .filter(message => message.conversationId === conversationId)
      .sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
  }
}

// Export an instance of the in-memory storage
export const storage = new MemStorage();