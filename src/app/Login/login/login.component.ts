import { Component, OnInit } from '@angular/core';
import { LoginService } from '../login.service';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  LoginForm!: FormGroup;

  constructor(private _fb: FormBuilder, private Login_Https: LoginService, private router: Router) { }

  ngOnInit(): void {
    if (localStorage.getItem('login')) {
      this.router.navigate(['/sus']);
    }

    this.LoginForm = this._fb.group({
      user_email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }


  login() {

    if (this.LoginForm.invalid) {

      this.LoginForm.markAllAsTouched();
      Swal.fire({
        icon: 'warning',
        title: 'Invalid Form',
        text: 'Please enter valid details'
      });

      return;
    }

    const email = this.LoginForm.value.user_email;
    const password = this.LoginForm.value.password;

    this.Login_Https.GetData(`login?user_email=${email}&password=${password}`)
      .subscribe((res: any) => {

        if (res.length > 0) {
          localStorage.setItem("login", JSON.stringify(res[0]));

          Swal.fire({
            icon: 'success',
            title: 'Login Successful',
            showConfirmButton: false,
            timer: 1500
          });

          setTimeout(() => {
            this.router.navigate(['/sus']);
          }, 2000);
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Login Failed',
            text: 'Invalid Email or Password'
          });
        }





      })




  }

}