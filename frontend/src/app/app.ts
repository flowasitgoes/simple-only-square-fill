import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GridCanvasComponent } from './components/grid-canvas/grid-canvas.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, GridCanvasComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('正方形填色游戏');
}
