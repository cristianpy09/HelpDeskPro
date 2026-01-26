import { IUser } from "@/app/models/user";
import { ITicket } from "@/app/models/tickets";
import { IComment } from "@/app/models/coments";
import mongoose from "mongoose";

// Helper to generate ObjectId-like strings for mocks if needed, 
// but we will use simple strings or valid ObjectId strings if the types require it.
// Since the models use mongoose.Types.ObjectId, we should try to match that or cast.
const generateId = () => new mongoose.Types.ObjectId();

export const mockUsers = [
  {
    _id: new mongoose.Types.ObjectId("65a0f1234567890123456789"),
    name: "Admin User",
    email: "admin@blabs.com",
    role: "agent",
    password: "password123", // In a real app this would be hashed
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: new mongoose.Types.ObjectId("65a0f1234567890123456790"),
    name: "Client User",
    email: "client@blabs.com",
    role: "client",
    password: "password123",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export const mockTickets: any[] = [
  {
    _id: new mongoose.Types.ObjectId("65a0f2234567890123456789"),
    title: "Login issue",
    description: "I cannot login to the system with my credentials.",
    createdBy: mockUsers[1]._id,
    assignedTo: mockUsers[0]._id,
    status: "open",
    priority: "high",
    createdAt: new Date(Date.now() - 3600000), // 1 hour ago
    updatedAt: new Date(Date.now() - 3600000),
  },
  {
    _id: new mongoose.Types.ObjectId("65a0f2234567890123456790"),
    title: "Feature request: Dark mode",
    description: "It would be nice to have a dark mode.",
    createdBy: mockUsers[1]._id,
    status: "open",
    priority: "low",
    createdAt: new Date(Date.now() - 86400000), // 1 day ago
    updatedAt: new Date(Date.now() - 86400000),
  },
  {
    _id: new mongoose.Types.ObjectId("65a0f2234567890123456791"),
    title: "Bug in report generation",
    description: "The PDF report is missing the header.",
    createdBy: mockUsers[1]._id,
    assignedTo: mockUsers[0]._id,
    status: "in_progress",
    priority: "medium",
    createdAt: new Date(Date.now() - 172800000), // 2 days ago
    updatedAt: new Date(),
  },
  {
    _id: new mongoose.Types.ObjectId("65a0f2234567890123456792"),
    title: "API Timeout",
    description: "Several endpoints are returning 504 Gateway Timeout errors intermittently.",
    createdBy: mockUsers[1]._id,
    assignedTo: mockUsers[0]._id,
    status: "pending_reply",
    priority: "high",
    createdAt: new Date(Date.now() - 1800000), // 30 mins ago
    updatedAt: new Date(),
  },
  {
    _id: new mongoose.Types.ObjectId("65a0f2234567890123456793"),
    title: "Update profile picture failed",
    description: "When I try to upload a PNG file, it says 'invalid format'.",
    createdBy: mockUsers[1]._id,
    status: "resolved",
    priority: "medium",
    createdAt: new Date(Date.now() - 259200000), // 3 days ago
    updatedAt: new Date(Date.now() - 86400000),
  },
  {
    _id: new mongoose.Types.ObjectId("65a0f2234567890123456794"),
    title: "Spelling error in footer",
    description: "There is a typo in the word 'Copyright' in the footer.",
    createdBy: mockUsers[1]._id,
    status: "closed",
    priority: "low",
    createdAt: new Date(Date.now() - 604800000), // 7 days ago
    updatedAt: new Date(Date.now() - 518400000),
  },
  {
    _id: new mongoose.Types.ObjectId("65a0f2234567890123456795"),
    title: "Server Migration Feedback",
    description: "The migration went smoothly, but the documentation needs updating.",
    createdBy: mockUsers[1]._id,
    status: "in_progress",
    priority: "low",
    createdAt: new Date(Date.now() - 43200000), // 12 hours ago
    updatedAt: new Date(),
  },
];

export const mockComments: any[] = [
  {
    _id: new mongoose.Types.ObjectId("65a0f3234567890123456789"),
    ticketId: mockTickets[0]._id,
    author: mockUsers[0]._id,
    message: "Have you tried resetting your password?",
    createdAt: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
  },
];

// Helper functions to simulate database operations

export const MockDB = {
  getTickets: async () => {
    // Simulate delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    return mockTickets;
  },
  createTicket: async (data: any) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const newTicket = {
      _id: generateId(),
      ...data,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    mockTickets.push(newTicket);
    return newTicket;
  },
  updateTicket: async (id: string, data: any) => {
     await new Promise((resolve) => setTimeout(resolve, 500));
     const index = mockTickets.findIndex(t => t._id.toString() === id);
     if (index !== -1) {
         mockTickets[index] = { ...mockTickets[index], ...data, updatedAt: new Date() };
         return mockTickets[index];
     }
     return null;
  },
  getUsers: async () => {
      return mockUsers;
  },
  findUserByEmail: async (email: string) => {
      return mockUsers.find(u => u.email === email);
  },
  getComments: async (ticketId?: string) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    if (ticketId) {
      return mockComments.filter(c => c.ticketId.toString() === ticketId).sort((a,b) => a.createdAt.getTime() - b.createdAt.getTime());
    }
    return mockComments;
  },
  createComment: async (data: any) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const newComment = {
      _id: generateId(),
      ...data,
      createdAt: new Date(),
    };
    mockComments.push(newComment);
    return newComment;
  },
  createUser: async (data: any) => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      const newUser = {
          _id: generateId(),
          ...data,
          createdAt: new Date(),
          updatedAt: new Date(),
      };
      mockUsers.push(newUser);
      return newUser;
  }
};
