// src/app/services/usuario.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Usuario {
  id?: number;
  nombre: string;
  email: string;
  password?: string;
  rol: 'ADMIN' | 'USER';
  activo: boolean;
  creadoEn?: string;
}

@Injectable({ providedIn: 'root' })
export class UsuarioService {

  private apiUrl = `${environment.apiUrl}/usuarios`;

  constructor(private http: HttpClient) {}

  listar(): Observable<Usuario[]>              { return this.http.get<Usuario[]>(this.apiUrl); }
  obtener(id: number): Observable<Usuario>    { return this.http.get<Usuario>(`${this.apiUrl}/${id}`); }
  crear(u: Usuario): Observable<Usuario>      { return this.http.post<Usuario>(this.apiUrl, u); }
  actualizar(id: number, u: Usuario)          { return this.http.put<Usuario>(`${this.apiUrl}/${id}`, u); }
  eliminar(id: number): Observable<void>      { return this.http.delete<void>(`${this.apiUrl}/${id}`); }
  buscar(nombre: string): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(`${this.apiUrl}/buscar`, { params: { nombre } });
  }
}

// ─────────────────────────────────────────────────────
// src/app/services/jwt.interceptor.ts
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const token = auth.getToken();

  if (token) {
    req = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    });
  }
  return next(req);
};
