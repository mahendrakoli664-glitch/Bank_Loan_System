import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule, DecimalPipe } from '@angular/common'

@Component({
  selector: 'app-emi-calculator',
  standalone: true,
  imports: [FormsModule, DecimalPipe, CommonModule],
  templateUrl: './emi-calculator.html',
  styleUrl: './emi-calculator.css',
})
export class EmiCalculator {
  amount = 0;
  rate = 0;
  months = 0;
  emi = 0;

  showMsg: boolean = false;

  calculateEmi() {

    if (this.amount > 0 && this.rate > 0 && this.months > 0){
      const interest = (this.amount * this.rate) / 100;

      const totalAmount = this.amount + interest;

      this.emi = totalAmount / this.months;

      this.showMsg = true
    }

  }
}
