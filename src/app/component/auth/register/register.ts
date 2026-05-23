import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../../services/auth';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone:true,
  imports: [RouterLink, FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  user = {
    name: '',
    email: '',
    password: ''
  }

  constructor(private api: Auth, private router: Router){}

  registration(){
    this.api.register(this.user).subscribe({
      next:(res:any)=>{
        console.log('register res:', res);

        this.router.navigate(['/login']);
      },
      error:(err:any)=>{
        console.log('error:', err);
      }
    })
  }
}
