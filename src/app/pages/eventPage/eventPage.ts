import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-event-page',
  imports: [],
  templateUrl: './eventPage.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class EventPage { }
