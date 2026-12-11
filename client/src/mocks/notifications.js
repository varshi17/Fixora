export const MOCK_NOTIFICATIONS = [
  {
    id: 'notif_1',
    title: 'Pothole Report in Progress',
    message: 'Road repair crew has been dispatched to Model Town Main Market for issue #FIX-2026-1082.',
    timestamp: '2026-11-03T11:05:00.000Z',
    read: false,
    type: 'status_update',
    issueId: 'FIX-2026-1082'
  },
  {
    id: 'notif_2',
    title: 'Resolution Confirmed! +50 Civic Points',
    message: 'Your report on Overflowing municipal dumpster #FIX-2026-1075 was marked resolved and verified by Sanitation Dept.',
    timestamp: '2026-11-01T16:45:00.000Z',
    read: false,
    type: 'reward',
    issueId: 'FIX-2026-1075'
  },
  {
    id: 'notif_3',
    title: 'New Community Upvotes on your report',
    message: '18 community citizens confirmed your report on Model Town Pothole.',
    timestamp: '2026-11-02T18:20:00.000Z',
    read: true,
    type: 'upvote',
    issueId: 'FIX-2026-1082'
  },
  {
    id: 'notif_4',
    title: 'Badge Unlocked: Neighbourhood Hero',
    message: 'Congratulations! You unlocked the Neighbourhood Hero badge for active civic participation.',
    timestamp: '2026-10-18T14:00:00.000Z',
    read: true,
    type: 'badge'
  }
];
