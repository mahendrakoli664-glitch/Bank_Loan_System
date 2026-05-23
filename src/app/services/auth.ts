import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  baseUrl = 'http://localhost:5000/api';

  constructor(private http: HttpClient){}

  register(user:any){
    return this.http.post(`${this.baseUrl}/auth/register`, user);
  }

  login(user:any){
    return this.http.post(`${this.baseUrl}/auth/login`, user);
  }
}
