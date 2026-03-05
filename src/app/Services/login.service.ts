import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { loginUsuarioInterface, UsuarioInterface } from '../Interfaces/usuario.interface';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  private baseUrl = "https://localhost:7160/api/Login"
  private http = inject(HttpClient);

  getUsuarios(): Observable<UsuarioInterface[]>{
    return this.http.get<UsuarioInterface[]>(`${this.baseUrl}/usuarios`);
  }

  login(usuario:loginUsuarioInterface){
    return this.http.post(`${this.baseUrl}/login`, usuario);
  }
}
