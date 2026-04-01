import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SuService {
constructor(private _https: HttpClient) { }

  AddsUsers(data: any) {
    return this._https.post("http://localhost:3000/Sus", data);
  }

  GetsUsers() {
    return this._https.get("http://localhost:3000/Sus");
  }

  UpdateUser(id: number, data: any) {
    return this._https.put(`http://localhost:3000/Sus/${id}`, data);
  }

  DeleteUser(id: number) {
    return this._https.delete(`http://localhost:3000/Sus/${id}`);
  }

}
