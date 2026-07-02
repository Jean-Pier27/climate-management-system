import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { ClimateRecord } from '../models/climate-record';

@Injectable({
  providedIn: 'root'
})
export class ClimateService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:3000/api/climate';

  getAll(): Observable<ClimateRecord[]> {
    return this.http.get<ClimateRecord[]>(this.apiUrl);
  }

  getById(id: number): Observable<ClimateRecord> {
    return this.http.get<ClimateRecord>(`${this.apiUrl}/${id}`);
  }

  create(record: Omit<ClimateRecord, 'id'>) {
  return this.http.post<ClimateRecord>(this.apiUrl, record);
}

  update(id: number, record: ClimateRecord): Observable<ClimateRecord> {
    return this.http.put<ClimateRecord>(`${this.apiUrl}/${id}`, record);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}