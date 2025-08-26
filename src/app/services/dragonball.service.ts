import { Injectable, signal } from '@angular/core';
import { Character } from '../interfaces/character.interface';

@Injectable({providedIn: 'root'})
export class DragonBallService {
  name = signal('');
  power = signal(0);


  characters = signal<Character[]>([
    { id: 1, name: 'Goku', power: 4000 },
    { id: 2, name: 'Vegueta', power: 3000 },
  ]);

  addCharacter(character: Character) {
    this.characters.update((lst) => [...lst, character])
  }
}
