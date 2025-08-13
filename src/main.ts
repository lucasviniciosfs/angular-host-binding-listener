import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { Rainbow } from './app/rainbow';

@Component({
  selector: 'app-root',
  imports: [Rainbow],
  template: `
    <h1>Hello from {{ name }}!</h1>
    <input appRainbow>
  `,
})
export class App {
  name = 'Angular';
}

bootstrapApplication(App);
