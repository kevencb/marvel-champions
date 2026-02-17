import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { HeroFormComponent } from '../../components/hero-form/hero-form.component';
import { HeroCardComponent } from '../../components/hero-card/hero-card.component';

export interface Hero {
  name: string;
  aspect: string;
  health: number;
}

@Component({
  selector: 'app-heroes',
  imports: [CommonModule, HeroFormComponent, HeroCardComponent],
  templateUrl: './heroes.component.html',
  styleUrl: './heroes.component.scss',
})
export class HeroesComponent {
  heroes: Hero[] = [
    { name: 'Iron Man', aspect: 'Leadership', health: 9 },
    { name: 'Spider-Man', aspect: 'Justice', health: 10 },
    { name: 'Captain Marvel', aspect: 'Aggression', health: 12 },
  ];
}
