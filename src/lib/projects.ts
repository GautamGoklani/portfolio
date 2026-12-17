/** All three share one stack, read from their own repos. The cards link the live sites, not the code. */
const STACK = ['React', 'TypeScript', 'Tailwind CSS', 'Hono', 'PostgreSQL', 'Drizzle ORM', 'Playwright'];

export const projects = [
  {
    slug: 'saffron-courtyard',
    name: 'Saffron Courtyard',
    type: 'Restaurant ordering',
    summary: 'A sample ordering app for a fictional Jaipur restaurant. It simulates table reservations, pickup and delivery using a mock menu.',
    challenge: 'What happens when the menu changes mid-order?',
    workflow: 'The demo lets you hide a sold-out dish or change its price while diners are browsing. At checkout, the server checks each item against the current menu before accepting the order.',
    decision: 'Staff manage orders in a shared queue. The customer’s account checks for status changes every five seconds, from preparation through delivery.',
    tech: STACK,
    liveUrl: 'https://saffron.gautamgoklani.com',
  },
  {
    slug: 'maison-solea',
    name: 'Maison Solea',
    type: 'Hotel reservations',
    summary: 'A booking prototype for a fictional hotel in Udaipur. It simulates room searches, 15-minute holds and front desk approvals.',
    challenge: 'How long should a room stay reserved?',
    workflow: 'The demo front desk can approve a hold, release the room or check in a confirmed guest. When a hold expires, the next availability check frees those nights for other guests.',
    decision: 'PostgreSQL stores one record per room per night, excluding the checkout date. A unique key prevents double bookings. If a change of dates fails, the transaction rolls back and the guest keeps the original stay.',
    tech: STACK,
    liveUrl: 'https://maison-solea.gautamgoklani.com',
  },
  {
    slug: 'forge-athletics',
    name: 'FORGE Athletics',
    type: 'Fitness studio',
    summary: 'A sample fitness app for a fictional Bengaluru studio. It shows how class bookings, membership credits and waitlists work together.',
    challenge: 'Who gets the last spot?',
    workflow: 'In this example, when a class fills up, members can join the waitlist without spending a credit. If someone cancels at least two hours before class, they get their credit back and the first eligible person in line gets the spot.',
    decision: 'The server checks membership, remaining credits, schedule conflicts and class capacity in one PostgreSQL transaction. A lock keeps two simultaneous requests from claiming the same opening.',
    tech: STACK,
    liveUrl: 'https://forge.gautamgoklani.com',
  },
];
