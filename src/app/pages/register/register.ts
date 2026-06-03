import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  email = '';
  password = '';

  constructor(
    private http: HttpClient,
    private router: Router
  ) { }

  register() {

    this.http.post(`${environment.apiUrl}/auth/register`, {
      email: this.email,
      password: this.password
    }).subscribe(() => {

      alert('Register success 🔥');

      this.router.navigate(['/']);
    });
  }

}
