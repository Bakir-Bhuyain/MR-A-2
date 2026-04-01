import { useState } from 'react';
import { toast } from 'react-toastify';

const initialTicketsData = [
  {
    id: 1001,
    title: "Login Issues - Can't Access Account",
    description: "Customer is unable to log in to their account. They've tried resetting their password multiple times but still...",
    customer: "John Smith",
    priority: "HIGH PRIORITY",
    status: "Open",
    createdAt: "1/15/2024"
  },
  {
    id: 1002,
    title: "Payment Failed - Card Declined",
    description: "Customer attempted to pay using Visa ending 1234 but the payment keeps failing despite sufficient balance.",
    customer: "Sarah Johnson",
    priority: "HIGH PRIORITY",
    status: "Open",
    createdAt: "1/16/2024"
  },
  {
    id: 1003,
    title: "Unable to Download Invoice",
    description: "Customer cannot download their January invoice from the billing section. The download button is...",
    customer: "Michael Brown",
    priority: "MEDIUM PRIORITY",
    status: "In Progress",
    createdAt: "1/17/2024"
  },
  {
    id: 1004,
    title: "Incorrect Billing Address",
    description: "Customer's billing address shows a different city. They updated it but it still displays the old one.",
    customer: "Emily Davis",
    priority: "LOW PRIORITY",
    status: "Open",
    createdAt: "1/18/2024"
  },
  {
    id: 1005,
    title: "App Crash on Launch",
    description: "Customer reports that the mobile app crashes immediately upon opening on Android 13.",
    customer: "David Wilson",
    priority: "HIGH PRIORITY",
    status: "Open",
    createdAt: "1/19/2024"
  },
  {
    id: 1006,
    title: "Refund Not Processed",
    description: "Customer requested a refund two weeks ago but has not received the amount yet.",
    customer: "Sophia Taylor",
    priority: "MEDIUM PRIORITY",
    status: "In Progress",
    createdAt: "1/20/2024"
  },
  {
    id: 1007,
    title: "Two-Factor Authentication Issue",
    description: "Customer is not receiving 2FA codes on their registered phone number.",
    customer: "James Anderson",
    priority: "HIGH PRIORITY",
    status: "Open",
    createdAt: "1/21/2024"
  },
  {
    id: 1008,
    title: "Unable to Update Profile Picture",
    description: "Customer tries to upload a new profile picture but gets 'Upload failed' error.",
    customer: "Olivia Martinez",
    priority: "LOW PRIORITY",
    status: "Open",
    createdAt: "1/22/2024"
  },
  {
    id: 1009,
    title: "Subscription Auto-Renewal",
    description: "Customer wants to enable auto-renewal for their subscription but the toggle is disabled.",
    customer: "Liam Thomas",
    priority: "MEDIUM PRIORITY",
    status: "In Progress",
    createdAt: "1/17/2024"
  },
  {
    id: 1010,
    title: "Missing Order Confirmation Email",
    description: "Customer placed an order but didn't receive a confirmation email even though payment succeeded.",
    customer: "Isabella Garcia",
    priority: "MEDIUM PRIORITY",
    status: "Open",
    createdAt: "1/24/2024"
  },
  {
    id: 1011,
    title: "Slow Website Performance",
    description: "Customer reports that the dashboard takes more than 10 seconds to load on their desktop.",
    customer: "William Anderson",
    priority: "MEDIUM PRIORITY",
    status: "Open",
    createdAt: "1/25/2024"
  },
  {
    id: 1012,
    title: "Export Feature Not Working",
    description: "The 'Export as CSV' button does nothing when clicked in the reports section.",
    customer: "Mia White",
    priority: "LOW PRIORITY",
    status: "Open",
    createdAt: "1/26/2024"
  },
  {
    id: 1013,
    title: "Email Notifications Disabled",
    description: "Customer is not getting any email alerts for new ticket replies.",
    customer: "Ethan Hall",
    priority: "HIGH PRIORITY",
    status: "Open",
    createdAt: "1/27/2024"
  },
  {
    id: 1014,
    title: "API Key Generation Error",
    description: "User gets a 403 Forbidden error whenever they try to generate a new API key.",
    customer: "Charlotte Lee",
    priority: "HIGH PRIORITY",
    status: "Open",
    createdAt: "1/28/2024"
  },
  {
    id: 1015,
    title: "Broken Link in Documentation",
    description: "The link for 'Getting Started' in the help doc points to a 404 page.",
    customer: "Benjamin Turner",
    priority: "LOW PRIORITY",
    status: "Open",
    createdAt: "1/29/2024"
  }
];

export const useTickets = () => {
  const [tickets, setTickets] = useState(initialTicketsData);
  const [tasks, setTasks] = useState([]);
  const [resolved, setResolved] = useState([]);

  // Statistical counts
  const inProgressCount = tasks.length;
  const resolvedCount = resolved.length;

  const addToTaskStatus = (ticket) => {
    // If already in tasks or resolved, don't add again
    if (tasks.find(t => t.id === ticket.id) || resolved.find(t => t.id === ticket.id)) {
      toast.info('Ticket is already in progress or resolved!', {
        position: "top-right",
        autoClose: 2000,
      });
      return;
    }

    // Add to tasks
    setTasks([...tasks, { ...ticket, status: 'In Progress' }]);
    
    // Update main tickets list status
    setTickets(tickets.map(t => 
      t.id === ticket.id ? { ...t, status: 'In Progress' } : t
    ));

    toast.success(`Task "${ticket.title}" added to progress!`, {
      position: "top-right",
      autoClose: 2000,
    });
  };

  const completeTask = (ticket) => {
    // 1. Remove from Task Status
    setTasks(tasks.filter(t => t.id !== ticket.id));
    
    // 2. Add to Resolved List
    setResolved([...resolved, { ...ticket, status: 'Resolved' }]);
    
    // 3. Remove from Customer Tickets list
    setTickets(tickets.filter(t => t.id !== ticket.id));

    toast.success(`Task "${ticket.title}" marked as Resolved!`, {
      position: "top-right",
      autoClose: 3000,
      theme: "colored"
    });
  };

  return {
    tickets,
    tasks,
    resolved,
    inProgressCount,
    resolvedCount,
    addToTaskStatus,
    completeTask
  };
};
