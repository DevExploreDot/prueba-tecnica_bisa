import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { GithubRepo } from '../models/postulante.model';

@Injectable({
  providedIn: 'root'
})
export class GithubService {

  private readonly apiUrlGithub = 'https://api.github.com/users';
  constructor(private http: HttpClient) { }

  getUserRepository(userName: string): Observable<GithubRepo[]>{
    return this.http.get<GithubRepo[]>(`${this.apiUrlGithub}/${userName}/repos`);
  }
}
