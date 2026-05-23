import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Loan } from '../../services/loan';
import { Router } from '@angular/router';

@Component({
  selector: 'app-apply-lon',
  standalone:true,
  imports: [FormsModule],
  templateUrl: './apply-lon.html',
  styleUrl: './apply-lon.css',
})
export class ApplyLon {
  newData = {
    name: '',
    email: '',
    panNo: '',
    aadharNo: '',
    loanType: '',
    amount: 0
  }

  constructor(private api: Loan, private router: Router){}

  newApply(form:any){

    this.api.applyLoan(this.newData).subscribe({
      next:(res:any)=>{
        console.log('new:', res);

        localStorage.setItem('loanId', res._id);

        this.router.navigate(['/dashboard']);

        form.resetForm();
      },
      error:(err:any)=>{
        console.log('new error:', err);
      }
    })
  }
}
