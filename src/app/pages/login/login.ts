import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
  standalone: true
})
export class Login {

  email = '';
  password = '';

  constructor(private http: HttpClient, private router: Router){}

  login(){
    this.http.post('http://localhost:3000/auth/login', {
      email: this.email,
      password: this.password
    }).subscribe((res: any) => {

      localStorage.setItem('token', res.token);

      alert('Login success 🔥');

      this.router.navigate(['/dashboard']);

    })

  }

}
