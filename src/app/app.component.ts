import { Component } from '@angular/core';
import { Icricket, playerData } from './data.ts/cricket';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  searchVal!: string

  num: number = 415577441

  data: string = `
      Lorem ipsum olor sit amet consectetur, adipisicing elit. Temporibus quasi natus aliquid quisquam maxime voluptatibus ipsa possimus quos officiis ducimus eligendi iusto laudantium laboriosam, dolor fugit reiciendis pariatur cupiditate fuga.
  `

  playerArr: Icricket[] = playerData

}
