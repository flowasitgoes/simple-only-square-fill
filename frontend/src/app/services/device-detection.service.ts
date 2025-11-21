import { Injectable } from '@angular/core';

export interface DeviceConfig {
  gridSize: number;
  cellSize: string;
}

export interface DeviceInfo {
  type: 'mobile' | 'tablet' | 'desktop';
  os: 'iOS' | 'Android' | 'Web';
  screenWidth: number;
  screenHeight: number;
  config: DeviceConfig;
}

@Injectable({
  providedIn: 'root'
})
export class DeviceDetectionService {
  
  constructor() { }

  /**
   * 检测设备类型
   */
  getDeviceType(): 'mobile' | 'tablet' | 'desktop' {
    const width = window.innerWidth;
    
    if (width < 768) {
      return 'mobile';
    } else if (width >= 768 && width < 1024) {
      return 'tablet';
    } else {
      return 'desktop';
    }
  }

  /**
   * 检测操作系统
   */
  getOS(): 'iOS' | 'Android' | 'Web' {
    const userAgent = navigator.userAgent || navigator.vendor;
    
    // iOS 检测
    if (/iPad|iPhone|iPod/.test(userAgent)) {
      return 'iOS';
    }
    
    // Android 检测
    if (/android/i.test(userAgent)) {
      return 'Android';
    }
    
    // 其他为 Web
    return 'Web';
  }

  /**
   * 获取屏幕尺寸
   */
  getScreenSize(): { width: number; height: number } {
    return {
      width: window.innerWidth,
      height: window.innerHeight
    };
  }

  /**
   * 根据设备类型获取推荐的网格配置
   */
  getDeviceConfig(deviceType?: 'mobile' | 'tablet' | 'desktop'): DeviceConfig {
    const type = deviceType || this.getDeviceType();
    
    const configs: Record<string, DeviceConfig> = {
      mobile: { gridSize: 3, cellSize: 'auto' },
      tablet: { gridSize: 5, cellSize: 'auto' },
      desktop: { gridSize: 7, cellSize: 'auto' }
    };
    
    return configs[type];
  }

  /**
   * 获取完整的设备信息
   */
  getDeviceInfo(): DeviceInfo {
    const deviceType = this.getDeviceType();
    const screenSize = this.getScreenSize();
    
    return {
      type: deviceType,
      os: this.getOS(),
      screenWidth: screenSize.width,
      screenHeight: screenSize.height,
      config: this.getDeviceConfig(deviceType)
    };
  }

  /**
   * 计算最佳画布尺寸（正方形）
   */
  getCanvasSize(): number {
    const width = window.innerWidth;
    const height = window.innerHeight;
    
    // 预留一些边距
    const maxWidth = width * 0.9;
    const maxHeight = height * 0.85;
    
    // 返回较小的值以确保正方形适配
    return Math.min(maxWidth, maxHeight);
  }

  /**
   * 检查是否为触摸设备
   */
  isTouchDevice(): boolean {
    return ('ontouchstart' in window) || 
           (navigator.maxTouchPoints > 0);
  }
}

