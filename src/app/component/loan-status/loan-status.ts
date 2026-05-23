import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Loan } from '../../services/loan';

@Component({
  selector: 'app-loan-status',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './loan-status.html',
  styleUrl: './loan-status.css',
})
export class LoanStatus implements OnInit{
  loanStatus: any[] = [];

  constructor(private api: Loan, private cd: ChangeDetectorRef){}

  ngOnInit(): void {
    this.getLoanList();
  }

  getLoanList(){
    this.api.getList().subscribe((res:any)=>{
      this.loanStatus = res;
      this.cd.detectChanges();
    })
  }
}
