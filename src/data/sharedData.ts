// Initial Data
let meetingRequests: any[] = [
  { id: 1, name: "Global Ventures", date: "March 22, 2026", type: "Pitch Deck Review" },
  { id: 2, name: "Sara VC", date: "March 25, 2026", type: "Initial Coffee Chat" }
];
let confirmedMeetings: string[] = ["March 20, 2026 - Sync with Tech Lead"];

// List of "listeners" (functions to call when data changes)
let listeners: (() => void)[] = [];

const notify = () => {
  listeners.forEach(listener => listener());
};

// --- EXPORTED FUNCTIONS ---

// SUBSCRIBE: Components use this to listen for changes
export const subscribeToMeetings = (listener: () => void) => {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter(l => l !== listener);
  };
};

// SEND REQUEST (Called by Investor)
export const addMeetingRequest = (req: any) => {
  const newRequest = {
    ...req,
    id: Date.now(), // Generate unique ID
  };
  meetingRequests.push(newRequest);
  notify();
};

// GET REQUESTS
export const getMeetingRequests = () => [...meetingRequests];

// ACCEPT REQUEST (Called by Entrepreneur)
export const acceptMeeting = (id: number) => {
  const reqIndex = meetingRequests.findIndex(r => r.id === id);
  if (reqIndex !== -1) {
    const req = meetingRequests[reqIndex];
    confirmedMeetings.push(`${req.date} with ${req.name}`);
    meetingRequests.splice(reqIndex, 1);
    notify();
  }
};

// DECLINE REQUEST
export const declineMeeting = (id: number) => {
  meetingRequests = meetingRequests.filter(r => r.id !== id);
  notify();
};

// GET CONFIRMED
export const getConfirmedMeetings = () => [...confirmedMeetings];