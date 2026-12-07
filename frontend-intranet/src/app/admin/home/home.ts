import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Navbar } from '../components/navbar/navbar';
import { Inactivity } from '../services/inactivity/inactivity';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    Navbar
  ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit, OnDestroy {
  protected usuario: any = null;

  constructor(
    private router: Router,
    private inactivity: Inactivity
  ) {}

  ngOnInit(): void {
    const userData = localStorage.getItem('usuario');
    if (userData) {
      this.usuario = JSON.parse(userData);
    }

    this.inactivity.iniciarVigilancia();
  }

  ngOnDestroy(): void {
    this.inactivity.detenerVigilancia();
  }

  protected cerrarSesion(): void {
    localStorage.removeItem('token_orden_gitlatam');
    localStorage.removeItem('usuario');
    localStorage.removeItem('permisos');
    this.router.navigate(['/login']);
  }
}