import { Component, inject } from '@angular/core';
import { Input } from '../input/input';
import { FormBuilder, FormGroup, FormsModule, Validators, ɵInternalFormsSharedModule, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Auth } from '../services/auth';

@Component({
  selector: 'app-login',
  imports: [Input, ɵInternalFormsSharedModule, FormsModule, ReactiveFormsModule, RouterLink],

  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  private readonly auth = inject(Auth)
  private readonly fb = inject(FormBuilder)
  loginForm: FormGroup = this.fb.group({
    email: [null, [Validators.required, Validators.email]],
    password: [null, [Validators.required, Validators.pattern('^[A-Za-z]{6}$')]]
  })
  flag: boolean = false
  mes: string = ''
  login() {
    if (this.loginForm.valid) {
      // this.auth.login(this.loginForm.value).pipe(map((res) => {
      //   console.log(res);
      //   return res
      // }))
      this.auth.login(this.loginForm.value).subscribe({
        next: (res) => {
          console.log(res)
          if (res.message = 'success') {
            this.flag = true
            this.mes = res.message
          }
        },
        error: (err) => {
          console.log(err)
        }
      })
    }
  }
  flagzero() {
    this.flag = false
  }



}
