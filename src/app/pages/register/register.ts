import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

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

    this.http.post('http://localhost:3000/auth/register', {
      email: this.email,
      password: this.password
    }).subscribe(() => {

      alert('Register success 🔥');

      this.router.navigate(['/']);
    });
  }

}
