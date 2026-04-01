import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  readonly BaseUrl = "http://localhost:3000/";

  constructor(private _Https: HttpClient) { }

  SaveData(Url: any, data: any) {
    return this._Https.post(this.BaseUrl + Url, data);
  }

  GetData(Url: any) {
    return this._Https.get(this.BaseUrl + Url);
  }
}
