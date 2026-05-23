import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Loan } from '../../services/loan';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  imports: [FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  update = {
    name: '',
    email: '',
    panNo: '',
    aadharNo: '',
    loanType: '',
    amount: 0
  }

  constructor(private api: Loan, private router: Router){}

  updateProfile(){

    const id = localStorage.getItem('loanId');

    if(!id){
      console.log('Loan ID not found');
      return;
    }

    this.api.updates(id, this.update).subscribe({
      next:(res:any)=>{
        console.log('update:', res);

        this.router.navigate(['/status'])
      },
      error:(err:any)=>{
        console.log('error:', err);
      }
    })
  }
}
