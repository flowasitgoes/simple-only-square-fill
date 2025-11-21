import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DeviceDetectionService, DeviceInfo } from '../../services/device-detection.service';

interface GridCell {
  row: number;
  col: number;
  filled: boolean;
  color: string;
}

@Component({
  selector: 'app-grid-canvas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './grid-canvas.component.html',
  styleUrls: ['./grid-canvas.component.css']
})
export class GridCanvasComponent implements OnInit, OnDestroy {
  deviceInfo: DeviceInfo | null = null;
  canvasSize: number = 0;
  gridSize: number = 5;
  cells: GridCell[][] = [];
  referenceCells: GridCell[][] = [];
  currentColor: string = '#3498db';
  isTouchDevice: boolean = false;
  showSuccessMessage: boolean = false;
  availableColors: string[] = ['#3498db', '#e74c3c', '#2ecc71', '#f39c12', '#9b59b6'];

  constructor(private deviceDetectionService: DeviceDetectionService) {}

  ngOnInit(): void {
    this.initializeCanvas();
    this.isTouchDevice = this.deviceDetectionService.isTouchDevice();
    this.generateNewPattern();
  }

  ngOnDestroy(): void {
    // 清理资源
  }

  /**
   * 初始化画布
   */
  initializeCanvas(): void {
    // 获取设备信息
    this.deviceInfo = this.deviceDetectionService.getDeviceInfo();
    
    // 设置网格大小
    this.gridSize = this.deviceInfo.config.gridSize;
    
    // 计算画布尺寸
    this.canvasSize = this.deviceDetectionService.getCanvasSize();
    
    // 初始化网格单元格
    this.initializeCells();
    
    console.log('设备信息:', this.deviceInfo);
    console.log('画布尺寸:', this.canvasSize);
    console.log('网格大小:', this.gridSize);
  }

  /**
   * 初始化网格单元格
   */
  initializeCells(): void {
    this.cells = [];
    for (let row = 0; row < this.gridSize; row++) {
      const rowCells: GridCell[] = [];
      for (let col = 0; col < this.gridSize; col++) {
        rowCells.push({
          row,
          col,
          filled: false,
          color: ''
        });
      }
      this.cells.push(rowCells);
    }
  }

  /**
   * 初始化参考图案网格
   */
  initializeReferenceCells(): void {
    this.referenceCells = [];
    for (let row = 0; row < this.gridSize; row++) {
      const rowCells: GridCell[] = [];
      for (let col = 0; col < this.gridSize; col++) {
        rowCells.push({
          row,
          col,
          filled: false,
          color: ''
        });
      }
      this.referenceCells.push(rowCells);
    }
  }

  /**
   * 生成新的随机图案
   */
  generateNewPattern(): void {
    this.initializeReferenceCells();
    
    // 随机生成图案
    for (let row = 0; row < this.gridSize; row++) {
      for (let col = 0; col < this.gridSize; col++) {
        // 50% 的概率填充颜色
        if (Math.random() > 0.3) {
          const randomColor = this.availableColors[Math.floor(Math.random() * this.availableColors.length)];
          this.referenceCells[row][col].filled = true;
          this.referenceCells[row][col].color = randomColor;
        }
      }
    }
    
    // 清空用户画布
    this.clearCanvas();
    this.showSuccessMessage = false;
  }

  /**
   * 监听窗口大小变化
   */
  @HostListener('window:resize', ['$event'])
  onResize(event: Event): void {
    // 重新计算画布尺寸
    this.canvasSize = this.deviceDetectionService.getCanvasSize();
    
    // 检测设备类型是否改变
    const newDeviceInfo = this.deviceDetectionService.getDeviceInfo();
    if (newDeviceInfo.type !== this.deviceInfo?.type) {
      // 设备类型改变，重新初始化
      this.initializeCanvas();
    }
  }

  /**
   * 处理单元格点击/触摸
   */
  onCellClick(cell: GridCell): void {
    cell.filled = !cell.filled;
    if (cell.filled) {
      cell.color = this.currentColor;
    } else {
      cell.color = '';
    }
  }

  /**
   * 获取单元格样式
   */
  getCellStyle(cell: GridCell): any {
    return {
      'background-color': cell.filled ? cell.color : 'transparent'
    };
  }

  /**
   * 获取画布容器样式
   */
  getCanvasContainerStyle(): any {
    return {
      'width.px': this.canvasSize,
      'height.px': this.canvasSize
    };
  }

  /**
   * 清空画布
   */
  clearCanvas(): void {
    this.cells.forEach(row => {
      row.forEach(cell => {
        cell.filled = false;
        cell.color = '';
      });
    });
    this.showSuccessMessage = false;
  }

  /**
   * 确认答案
   */
  checkAnswer(): void {
    let isCorrect = true;
    
    // 逐个比对每个单元格
    for (let row = 0; row < this.gridSize; row++) {
      for (let col = 0; col < this.gridSize; col++) {
        const userCell = this.cells[row][col];
        const refCell = this.referenceCells[row][col];
        
        // 检查填充状态和颜色是否一致
        if (userCell.filled !== refCell.filled || userCell.color !== refCell.color) {
          isCorrect = false;
          break;
        }
      }
      if (!isCorrect) break;
    }
    
    if (isCorrect) {
      this.showSuccessMessage = true;
      // 3秒后自动隐藏提示
      setTimeout(() => {
        this.showSuccessMessage = false;
      }, 3000);
    } else {
      // 显示错误提示
      alert('还有些地方不太对，再试试看！');
    }
  }

  /**
   * 改变颜色
   */
  changeColor(color: string): void {
    this.currentColor = color;
  }
}

