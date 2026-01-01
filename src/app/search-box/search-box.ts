import { Component, model, input } from '@angular/core';

@Component({
  selector: 'app-search-box',
  standalone: true,
  imports: [],
  templateUrl: './search-box.html',
  styleUrls: ['./search-box.scss']
})
export class SearchBoxComponent {
  value = model<string>('');
  disabled = input<boolean>(false);
}
