import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ClimateListComponent } from './components/climate-list/climate-list.component';

@Component({
  selector: 'app-root',
  imports: [ClimateListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend-angular');
}
