
import { MemoryEvent } from '../types';

// Mock data: A list of predefined events spanning multiple years
// We will filter these based on current month/day in the UI logic
export const PREDEFINED_MEMORIES: MemoryEvent[] = [
  {
    id: '1',
    title: 'The First Local Coffee Shop Opened',
    description: 'A quiet morning that changed the neighborhood forever. We spent hours here discussing the future.',
    date: '2023-03-24',
    imageUrl: 'https://picsum.photos/seed/coffee/800/600',
    location: 'Downtown Square'
  },
  {
    id: '2',
    title: 'Autumn Park Concert',
    description: 'The local band played jazz as the leaves fell. It was the first time we realized how much we love this city.',
    date: '2022-10-15',
    imageUrl: 'https://picsum.photos/seed/park/800/600',
    location: 'Central Park'
  },
  {
    id: '3',
    title: 'Summer Solstice Festival',
    description: 'The longest day of the year spent by the river. Fireworks illuminated the night sky.',
    date: '2021-06-21',
    imageUrl: 'https://picsum.photos/seed/summer/800/600',
    location: 'Riverbank'
  },
  {
    id: '4',
    title: 'Old Library Renovation',
    description: 'They finally opened the new wing. Thousands of new stories waiting to be told.',
    date: '2022-03-24',
    imageUrl: 'https://picsum.photos/seed/library/800/600',
    location: 'Public Library'
  },
  {
    id: '5',
    title: 'The Great Snowfall',
    description: 'Record-breaking snow covered every street. Everything was silent and white for three whole days.',
    date: '2020-01-12',
    imageUrl: 'https://picsum.photos/seed/snow/800/600',
    location: 'Old Town'
  },
  {
    id: '6',
    title: 'Local Gallery Exhibition',
    description: 'Our first local artist reached national fame. The colors in this room were unforgettable.',
    date: '2021-03-24',
    imageUrl: 'https://picsum.photos/seed/art/800/600',
    location: 'Art District'
  },
  {
    id: '7',
    title: 'Bicycle Path Opening',
    description: 'The green belt was finally connected. A sunny day for a ride through the woods.',
    date: '2019-05-18',
    imageUrl: 'https://picsum.photos/seed/bike/800/600',
    location: 'Outer Rim'
  },
  {
    id: '8',
    title: 'Founders Day',
    description: 'Commemorating the establishment of our local heritage. A day of community and shared history.',
    date: '2018-03-24',
    imageUrl: 'https://picsum.photos/seed/history/800/600',
    location: 'Heritage Site'
  }
];
