import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { InventoryService } from '../../services/inventory.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {
  productos: any[] = [];
  movimientos: any[] = [];

  constructor(
    private inventoryService: InventoryService,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.cargarDatos();
    }
  }

  cargarDatos(): void {
    // Cargar inventario actual
    this.inventoryService.getProductsWithStock().subscribe({
      next: (data: any[]) => this.productos = data,
      error: (err: any) => console.error('Error cargando productos', err)
    });

    // Cargar historial de movimientos
    this.inventoryService.getMovementHistory().subscribe({
      next: (data: any[]) => this.movimientos = data,
      error: (err: any) => console.error('Error cargando movimientos', err)
    });
  }
}