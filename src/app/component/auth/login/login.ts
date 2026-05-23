import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../../services/auth';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [RouterLink, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  user = {
    email: '',
    password: ''
  }

  constructor(private api: Auth, private router: Router){}

  loginUser(){
    this.api.login(this.user).subscribe({
      next:(res:any)=>{
        console.log('login res:', res);

        localStorage.setItem('token', res.token);
        this.router.navigate(['/dashboard']);
      },
      error:(err:any)=>{
        console.log('error:', err);
      }
    })
  }
}
