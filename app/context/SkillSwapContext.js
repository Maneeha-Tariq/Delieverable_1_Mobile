
import React, { createContext, useContext, useState } from 'react';
import { COLORS } from '../../constants/theme';

const SkillSwapContext = createContext(null);

const initialRequests = [
  {
    id: '1',
    name: 'Ayesha Khan',
    initials: 'AK',
    skill: 'UI/UX Design',
    message: 'I would love to learn Figma from you!',
    type: 'Incoming',
    status: 'Pending',
    color: COLORS.lavender,
  },
  {
    id: '2',
    name: 'Hassan Ali',
    initials: 'HA',
    skill: 'React Native',
    message: 'Interested in exchanging development skills.',
    type: 'Incoming',
    status: 'Pending',
    color: COLORS.mint,
  },
  {
    id: '3',
    name: 'Sara Ahmed',
    initials: 'SA',
    skill: 'Graphic Design',
    message: 'Your request has been sent.',
    type: 'Sent',
    status: 'Pending',
    color: COLORS.peach,
  },
];

const initialSessions = [
  {
    id: '101',
    name: 'Ayesha Khan',
    initials: 'AK',
    skill: 'UI/UX Design',
    date: '09',
    day: 'WED',
    time: '10:30 AM',
    duration: '60 minutes',
    sessionType: 'Online',
    notes: 'Learning Figma basics',
    status: 'Completed',
  },
  {
    id: '102',
    name: 'Hassan Ali',
    initials: 'HA',
    skill: 'React Native',
    date: '11',
    day: 'FRI',
    time: '02:00 PM',
    duration: '45 minutes',
    sessionType: 'Online',
    notes: 'React Native components practice',
    status: 'Confirmed',
  },
  {
    id: '103',
    name: 'Sara Ahmed',
    initials: 'SA',
    skill: 'Graphic Design',
    date: '12',
    day: 'SAT',
    time: '04:00 PM',
    duration: '60 minutes',
    sessionType: 'In Person',
    notes: 'Design feedback session',
    status: 'Confirmed',
  },
];

export function SkillSwapProvider({ children }) {
  const [requests, setRequests] = useState(initialRequests);
  const [sessions, setSessions] = useState(initialSessions);

  const acceptRequest = (id) => {
    setRequests(current =>
      current.map(item =>
        item.id === id
          ? { ...item, status: 'Accepted' }
          : item
      )
    );
  };

  const declineRequest = (id) => {
    setRequests(current =>
      current.map(item =>
        item.id === id
          ? { ...item, status: 'Rejected' }
          : item
      )
    );
  };

  const scheduleSession = (requestId, details) => {
    const newSession = {
      id: Date.now().toString(),
      requestId,
      ...details,
      status: 'Confirmed',
    };

    setSessions(current => [...current, newSession]);

    setRequests(current =>
      current.map(item =>
        item.id === requestId
          ? { ...item, status: 'Scheduled' }
          : item
      )
    );
  };

  return (
    <SkillSwapContext.Provider
      value={{
        requests,
        sessions,
        acceptRequest,
        declineRequest,
        scheduleSession,
      }}
    >
      {children}
    </SkillSwapContext.Provider>
  );
}

export function useSkillSwap() {
  const context = useContext(SkillSwapContext);

  if (!context) {
    throw new Error(
      'useSkillSwap must be used inside SkillSwapProvider'
    );
  }

  return context;
}
