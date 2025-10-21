import { Component, inject } from '@angular/core';
import { Input } from "../input/input";
import { FormBuilder, FormGroup, FormsModule, Validators, ɵInternalFormsSharedModule, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from "@angular/router";
import { Auth } from '../services/auth';

@Component({
  selector: 'app-signup',
  imports: [Input, ɵInternalFormsSharedModule, FormsModule, ReactiveFormsModule, RouterLink, RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.css'
})
export class Signup {
  private readonly fb = inject(FormBuilder)
  private readonly auth = inject(Auth)
  private readonly router = inject(Router)
  signupForm: FormGroup = this.fb.group({
    name: [null, [Validators.required]],
    email: [null, [Validators.email, Validators.required]],
    // 6 characters
    password: [null, [Validators.required, Validators.pattern('^[A-Za-z]{6}$')]],
    rePassword: [null, [Validators.required, Validators.pattern('^[A-Za-z]{6}$')]],
    phone: [null, [Validators.required, Validators.pattern('^01[0125][0-9]{8}$')]],
  })
  flag: boolean = false
  mes: string = ''
  signup() {
    if (this.signupForm.valid) {
      console.log(this.signupForm.value)
      this.auth.signup(this.signupForm.value).subscribe({
        next: (res) => {
          console.log(res)
          this.flag = true
          this.mes = res.message
          setTimeout(() => {
            this.router.navigate(['/login'])
          }, 2000);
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
