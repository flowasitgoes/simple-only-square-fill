import { TestBed } from '@angular/core/testing';
import { DeviceDetectionService } from './device-detection.service';

describe('DeviceDetectionService', () => {
  let service: DeviceDetectionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DeviceDetectionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should detect device type', () => {
    const deviceType = service.getDeviceType();
    expect(['mobile', 'tablet', 'desktop']).toContain(deviceType);
  });

  it('should get device info', () => {
    const deviceInfo = service.getDeviceInfo();
    expect(deviceInfo).toBeTruthy();
    expect(deviceInfo.type).toBeTruthy();
    expect(deviceInfo.config).toBeTruthy();
    expect(deviceInfo.config.gridSize).toBeGreaterThan(0);
  });

  it('should calculate canvas size', () => {
    const canvasSize = service.getCanvasSize();
    expect(canvasSize).toBeGreaterThan(0);
  });
});

