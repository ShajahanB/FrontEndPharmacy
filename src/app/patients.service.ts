import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Patient } from '../Patient';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PatientsService {
  private baseUrl = 'http://localhost:9081/patients'; 

  constructor(private http:HttpClient) { }



  getPatients(): Observable<Patient[]> {
    return this.http.get<Patient[]>('http://localhost:9081/patient/allPatients');
  }

  addPatient(patient: Patient): Observable<Patient> {
    return this.http.post<Patient>('http://localhost:9081/patient/savePatient', patient);
  }

  


  updatePatient(id: number, patient: Patient): Observable<Patient> {
  return this.http.put<Patient>(
    `http://localhost:9081/patient/updatePatient/${id}`,
    patient
  );
}

  deletePatient(id: number): Observable<void> {
    return this.http.delete<void>(`http://localhost:9081/patient/deletePatient/${id}`);
  }
}
