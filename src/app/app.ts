import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonDemo } from './nx-welcome';

@Component({
  imports: [ButtonDemo, RouterModule],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected title = 'markdowns-primeng';
}
