import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Loan {
  baseUrl = 'http://localhost:5000/api';

  constructor(private http: HttpClient){}

  // Apply Loan
  applyLoan(data: any) {

    const token = localStorage.getItem('token');

    return this.http.post(
      `${this.baseUrl}/loan`,
      data,
      {
        headers: {
          Authorization:token || ''
        }
      }
    );
  }

  //get all loan apply data
  allLoanData(){
    const token = localStorage.getItem('token');

    return this.http.get(`${this.baseUrl}/loan`,
      {
        headers: {
          Authorization:token || ''
        }
      }
    );
  }

  //update loans
  updates(id:any, data:any){
    const token = localStorage.getItem('token');

    return this.http.put(`${this.baseUrl}/loan/${id}`,
      data, 
      {
        headers: {
          Authorization:token || ''
        }
      }
    );
  }

  // get list data
  getList(){
    const token = localStorage.getItem('token');

    return this.http.get(`${this.baseUrl}/loan/my`,
      {
        headers: {
          Authorization:token || ''
        }
      }
    );
  }
}
