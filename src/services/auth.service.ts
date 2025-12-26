
import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../models';

const MOCK_USERS: User[] = [
  { id: '1', name: 'Admin Owner', email: 'admin@petshop.com', role: 'admin' },
  { id: '2', name: 'John Doe', email: 'john@petshop.com', role: 'employee' }
];

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly _currentUser = signal<User | null>(null);
  readonly currentUser = this._currentUser.asReadonly();
  readonly isLoggedIn = signal(false);

  constructor(private router: Router) {
    const storedUser = localStorage.getItem('petshop_user');
    if (storedUser) {
      this._currentUser.set(JSON.parse(storedUser));
      this.isLoggedIn.set(true);
    }
  }

  login(email: string, password: string):boolean {
    // This is a mock login. In a real app, you would call an API.
    const user = MOCK_USERS.find(u => u.email === email);
    if (user && password === 'password') { // Using a simple password for demo
      this._currentUser.set(user);
      this.isLoggedIn.set(true);
      localStorage.setItem('petshop_user', JSON.stringify(user));
      this.router.navigate(['/dashboard']);
      return true;
    }
    this.isLoggedIn.set(false);
    return false;
  }

  logout(): void {
    this._currentUser.set(null);
    this.isLoggedIn.set(false);
    localStorage.removeItem('petshop_user');
    this.router.navigate(['/login']);
  }
}
