import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Loan } from '../../services/loan';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit{
  allLoans: any[] = [];
  notification: any[] = [];

  TotalLoans = 0;
  Approved = 0;
  Pending = 0;
  Rejected = 0;

  constructor(private api: Loan){}

  ngOnInit(): void {
    this.getAllLoans();
  }

  getAllLoans(){
    this.api.allLoanData().subscribe((res:any)=>{
      console.log(res);
      this.allLoans = res;

      this.TotalLoans = res.length;

      this.Approved = res.filter(
        (loan: any) => loan.status === 'Approved'
      ).length;

      this.Pending = res.filter(
        (loan: any) => loan.status === 'Pending'
      ).length;

      this.Rejected = res.filter(
        (loan: any) => loan.status === 'Rejected'
      ).length;

      this.notification = res.map((loan:any) =>{
        if (loan.status === 'Approved') {
          return `Your ${loan.loanType} has been Approved`
        }
        else if(loan.status === 'Pending'){
          return `Your ${loan.loanType} is Pending`
        }
        else{
          return `Your ${loan.loanType} has been rejected`
        }
      })

    });
  }

  rejectLoan(id: any) {

    this.api.updates(id, { status: 'Rejected' }).subscribe({
      next: () => {
        this.getAllLoans();
      },
      error: (err: any) => {
        console.log(err);
      }
    });

  }

  editLoan(id: any) {

    const newType = prompt('Enter New Loan Type');

    if (newType) {

      this.api.updates(id, { loanType: newType }).subscribe({
        next: () => {
          this.getAllLoans();
        },
        error: (err: any) => {
          console.log(err);
        }
      });

    }

  }
}
