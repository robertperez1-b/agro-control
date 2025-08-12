import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PlagaService {
  private apiUrl = 'http://localhost:5000/api/plagas';

  constructor(private http: HttpClient) { }

  getPlagas(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  addPlaga(plaga: any): Observable<any> {
    return this.http.post(this.apiUrl, plaga);
  }
}
