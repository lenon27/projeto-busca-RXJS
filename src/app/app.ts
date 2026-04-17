import { Component } from '@angular/core';
import { UserSearchComponent } from './features/user-search/user-search.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [UserSearchComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {}
