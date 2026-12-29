import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { EVENTS } from '../../data/events.data';
import { EventItem } from '../../models/event.model';

@Component({
  selector: 'app-event-details',
  imports: [DatePipe, CurrencyPipe, RouterLink],
  templateUrl: './event-details.html',
  styleUrl: './event-details.css'
})
export class EventDetails {
  private route = inject(ActivatedRoute);
  event: EventItem | undefined;

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.event = EVENTS.find(e => e.id === id);
  }
}