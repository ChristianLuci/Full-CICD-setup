import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

const API_URL = 'http://localhost:8000';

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
    const formData = new FormData();
    formData.append('username', username);
    formData.append('password', password);
    return this.http.post(`${API_URL}/auth/login`, formData);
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
