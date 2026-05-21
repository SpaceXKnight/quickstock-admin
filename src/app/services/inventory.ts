import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class InventoryService {
  // Asegúrate de que esta URL coincida con la de tu API en Visual Studio
  private apiUrl = 'https://localhost:7224/api';

  constructor(private http: HttpClient) { }

  getProductsWithStock(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/productos/stock`);
  }

  getMovementHistory(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/movimientos`);
  }
}