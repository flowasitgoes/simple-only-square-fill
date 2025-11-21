import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GridCanvasComponent } from './grid-canvas.component';
import { DeviceDetectionService } from '../../services/device-detection.service';

describe('GridCanvasComponent', () => {
  let component: GridCanvasComponent;
  let fixture: ComponentFixture<GridCanvasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GridCanvasComponent],
      providers: [DeviceDetectionService]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GridCanvasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize canvas on init', () => {
    expect(component.deviceInfo).toBeTruthy();
    expect(component.gridSize).toBeGreaterThan(0);
    expect(component.cells.length).toBe(component.gridSize);
  });

  it('should toggle cell state on click', () => {
    const cell = component.cells[0][0];
    const initialState = cell.filled;
    component.onCellClick(cell);
    expect(cell.filled).toBe(!initialState);
  });

  it('should clear canvas', () => {
    component.cells[0][0].filled = true;
    component.cells[0][0].color = '#3498db';
    component.clearCanvas();
    expect(component.cells[0][0].filled).toBe(false);
    expect(component.cells[0][0].color).toBe('');
  });
});

