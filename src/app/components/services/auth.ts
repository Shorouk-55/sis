import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  private readonly http = inject(HttpClient)
  signup(data: object): Observable<any> {
    return this.http.post('https://ecommerce.routemisr.com/api/v1/auth/signup', data)
  }
  login(data: object): Observable<any> {
    return this.http.post('https://ecommerce.routemisr.com/api/v1/auth/signin', data)
  }
}
