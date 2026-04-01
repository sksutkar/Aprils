import { Component } from '@angular/core';
import Swal from 'sweetalert2';
import { LoginService } from '../login.service';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {
  SignUpForm!: FormGroup;

  constructor(private _fb: FormBuilder, private _LoginHttps: LoginService, private router: Router) { }


 ngOnInit(): void {
    this.createForm();
  }

  createForm() {
    this.SignUpForm = this._fb.group({
      user: ['', Validators.required],
      user_email: ['', [Validators.required, Validators.email]],
      mobile: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    })
  } 


 signup(){
  if(this.SignUpForm.invalid){
   this.SignUpForm.markAllAsTouched();
   Swal.fire({
        icon: 'warning',
        title: 'Invalid Form',
        text: 'Please fill all fields correctly'
      });

      return;
  }

 this._LoginHttps.SaveData('login',this.SignUpForm.value)
 .subscribe((res:any)=>{
  Swal.fire({
          icon: 'success',
          title: 'Signup Successful',
          text: 'Account created successfully',
          confirmButtonText: 'Go to Login'
        }).then(()=>{
          this.router.navigate(['/login']);
        })
 })


 }

}
