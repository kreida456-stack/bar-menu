import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { NavBar } from './nav-bar/nav-bar';
import { Product } from './product/product';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, NavBar, Product],
  template: `
    <app-header />
    <app-nav-bar />
    <app-product />
  `,
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('bar-menu');
}
