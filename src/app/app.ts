import { Component, signal } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';

import { List } from './list/list';
import { Nav } from "./nav/nav";

import { CommonModule } from '@angular/common';
import { Form } from "./form/form";

@Component({
  selector: 'app-root',
  imports: [RouterModule, Nav,  CommonModule],
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Contact-management');
}
