import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Hero } from '../../pages/heroes/heroes.component';

@Component({
  selector: 'app-hero-card',
  imports: [CommonModule],
  templateUrl: './hero-card.component.html',
  styleUrl: './hero-card.component.scss',
})
export class HeroCardComponent {
  @Input() hero!: Hero;
}
