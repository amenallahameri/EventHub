import { EventItem } from '../models/event.model';

export const EVENTS: EventItem[] = [
  {
    id: 1,
    title: 'TypeScript Workshop',
    category: 'Workshop',
    date: '2026-11-15',
    place: 'Campus A - Room 101',
    price: 0,
    imageUrl: 'typescript.jpg',
    description: 'Hands-on introduction to TypeScript: types, interfaces, generics and strict mode.'
  },
  {
    id: 2,
    title: 'Angular Signals Deep Dive',
    category: 'Talk',
    date: '2026-11-22',
    place: 'Campus B - Auditorium',
    price: 5,
    imageUrl: 'angular.jpg',
    description: 'Understand signals, computed values, effects and how they replace classic change detection.'
  },
  {
    id: 3,
    title: 'Hackathon Night',
    category: 'Competition',
    date: '2026-12-01',
    place: 'Innovation Lab',
    price: 0,
    imageUrl: 'hackathon.jpg',
    description: 'A 12-hour coding competition. Teams of 3, open topic, prizes for the top three.'
  },
  {
    id: 4,
    title: 'Football Tournament',
    category: 'Sport',
    date: '2026-12-07',
    place: 'University Stadium',
    price: 3,
    imageUrl: 'football.jpg',
    description: '5-a-side football tournament between student associations.'
  },
  {
    id: 5,
    title: 'CSS Layout Masterclass',
    category: 'Workshop',
    date: '2026-12-12',
    place: 'Campus A - Room 204',
    price: 8,
    imageUrl: 'css.jpg',
    description: 'Flexbox, Grid and container queries. Build a responsive card grid from scratch.'
  },
  {
    id: 6,
    title: 'Cloud & DevOps Meetup',
    category: 'Meetup',
    date: '2026-12-18',
    place: 'Campus C - Co-working space',
    price: 0,
    imageUrl: 'cloud.jpg',
    description: 'Community meetup about containers, CI/CD and deploying Angular apps.'
  },
  {
    id: 7,
    title: 'AI in Education Talk',
    category: 'Talk',
    date: '2027-01-10',
    place: 'Campus B - Auditorium',
    price: 5,
    imageUrl: 'ai.jpg',
    description: 'How generative AI is changing the way students learn and teachers assess.'
  },
  {
    id: 8,
    title: 'Basketball Friendly',
    category: 'Sport',
    date: '2027-01-17',
    place: 'Sports Hall',
    price: 2,
    imageUrl: 'basketball.jpg',
    description: 'Friendly basketball match open to all students. Bring your team.'
  }
];

export const CATEGORIES: string[] = ['All', 'Workshop', 'Talk', 'Meetup', 'Competition', 'Sport'];