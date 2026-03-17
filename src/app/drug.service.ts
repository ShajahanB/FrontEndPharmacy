import { Injectable, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Drug } from '../Drug';

@Injectable({
  providedIn: 'root'
})
export class DrugService {

  drugs:any

  constructor(private Http:HttpClient) { }
  

   getAllDrugs():Observable<Drug[]>{

     return this.Http.get<Drug[]>("http://localhost:9081/drug/listDrug");
   }

   saveDrug(Drug:any):Observable<any>{

    return this.Http.post("http://localhost:9081/drug/saveDrug", Drug);

   }

  

  }


