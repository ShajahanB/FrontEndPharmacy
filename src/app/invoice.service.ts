import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class InvoiceService {

  private baseUrl = 'http://localhost:9081/api/invoices';


  constructor(private http:HttpClient) { }

 getDrugByName(name: string):Observable<any> {
    return this.http.get(`${this.baseUrl}/drug/${name}`);
  }

  createInvoice(Invoice: any): Observable<any> {
    return this.http.post('http://localhost:9081/api/invoices/saveInvoice', Invoice);
  }



}
