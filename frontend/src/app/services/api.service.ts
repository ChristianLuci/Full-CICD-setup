import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

// Same origin: nginx (Docker) or the ng serve proxy forwards /api to the backend
const API_URL = '/api';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  constructor(private http: HttpClient) {}

  private getHeaders() {
    const token = localStorage.getItem('token');
    return {
      headers: new HttpHeaders({
        Authorization: token ? `Bearer ${token}` : ''
      })
    };
  }

  /* --- Auth --- */
  login(username: string, password: string): Observable<any> {
    return this.http.post(`${API_URL}/auth/login`, { username, password });
  }

  register(username: string, password: string): Observable<any> {
    return this.http.post(`${API_URL}/auth/register`, { username, password });
  }

  resetPassword(username: string, newPassword: string): Observable<any> {
    return this.http.post(`${API_URL}/auth/password-reset`, { username, new_password: newPassword });
  }

  getMe(): Observable<any> {
    return this.http.get(`${API_URL}/auth/me`, this.getHeaders());
  }

  /* --- Tasks --- */
  getTasks(): Observable<any[]> {
    return this.http.get<any[]>(`${API_URL}/tasks`, this.getHeaders());
  }

  createTask(title: string): Observable<any> {
    return this.http.post(`${API_URL}/tasks`, { title }, this.getHeaders());
  }

  deleteTask(id: number): Observable<any> {
    return this.http.delete(`${API_URL}/tasks/${id}`, this.getHeaders());
  }
}
