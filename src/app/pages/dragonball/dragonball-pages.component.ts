import { Component, signal } from '@angular/core';
import { Character } from '../../interfaces/character.interface';



@Component({
  selector: 'app-dragonball-pages',
  imports: [],
  templateUrl: './dragonball-pages.component.html',
})

export class DragonballPagesComponent {

  name = signal('');
  power = signal(0);

  characters = signal<Character[]>([
    { id: 1, name: 'Goku', power: 4000 },
  ]);

  addCharacter() {
  if (!this.name() || !this.power() || this.power() <= 0) return;

  const newCharacter: Character = {
    id: Math.floor(Math.random() * 10000),
    name: this.name(),
    power: this.power(),
  };

    this.characters.update((lst) => [...lst, newCharacter]);
  }

}
