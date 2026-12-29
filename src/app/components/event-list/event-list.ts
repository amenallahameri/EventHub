import { Component, signal, computed } from '@angular/core';
import { EVENTS, CATEGORIES } from '../../data/events.data';
import { EventItem } from '../../models/event.model';
import { EventCard } from '../event-card/event-card';

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css'
})
export class EventList {
  // The list of all events stored in a Signal
  events = signal<EventItem[]>(EVENTS);

  // Favorites stored as a Signal of ids
  favorites = signal<number[]>([]);
  favoriteCount = computed(() => this.favorites().length);

  // Selected category Signal
  selectedCategory = signal<string>('All');

  categories = CATEGORIES;

  // Computed filtered list
  filteredEvents = computed(() => {
    const cat = this.selectedCategory();
    return cat === 'All'
      ? this.events()
      : this.events().filter(e => e.category === cat);
  });

  onCategoryChange(value: string) {
    this.selectedCategory.set(value);
  }

  // Called when EventCard emits the favorite toggle
  toggleFavorite(id: number) {
    this.favorites.update(current =>
      current.includes(id)
        ? current.filter(fid => fid !== id)
        : [...current, id]
    );
  }

  isFavorite(id: number): boolean {
    return this.favorites().includes(id);
  }
}