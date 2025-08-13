import { Directive, HostBinding, HostListener } from '@angular/core';

@Directive({
  selector: '[appRainbow]',
})
export class Rainbow {
  possibleColors = [
    'darksalmon',
    'hotpink',
    'lightskyblue',
    'goldenrod',
    'peachpuff',
    'mediumspringgreen',
    'cornflowerblue',
    'blanchedalmond',
    'lightslategrey',
  ];

  @HostBinding('style.color') color!: string;
  @HostBinding('style.outline-color') outlineColor!: string;

  @HostListener('focusin', ['$event']) apply(event: KeyboardEvent) {
    let random = Math.floor(Math.random() * this.possibleColors.length);
    this.color = this.possibleColors[random];
    this.outlineColor = this.possibleColors[random];
  }
}
