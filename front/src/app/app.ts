import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from './features/notes/pages/home/home';
import { Sidenav } from "./shared/components/sidenav/sidenav/sidenav";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, Sidenav],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'miniapinotes';
}
