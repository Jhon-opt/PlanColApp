import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'footer',
  imports: [],
  templateUrl: './footer.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Footer { }
