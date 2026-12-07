import { CommonModule } from '@angular/common';
import { Component, ElementRef, HostListener, OnInit, ViewChild } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';
import { UsuariosService } from '../../services/api/usuarios/usuarios';
import { ModalService } from '../../services/modal/modal';
import { MessagesService } from '../../services/messages/messages';

export interface NavItem {
  id: string;
  label: string;
  route: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar implements OnInit {
  @ViewChild('navDock') navDock!: ElementRef<HTMLElement>;

  protected activeIndex = 0;
  protected isMoving = false;
  private moveTimeout: any;

  // Agrega o quita apartados aquí y el navbar se adaptará automáticamente
  protected readonly navItems: NavItem[] = [
    { id: 'home',     label: 'Inicio',  route: '/admin' },
    { id: 'orders',   label: 'Órdenes', route: '/admin/ordenes' },
    { id: 'messages', label: 'Avisos',  route: '/admin/mensajes' },
    { id: 'profile',  label: 'Perfil',  route: '/admin/perfil' },
    { id: 'settings', label: 'Ajustes', route: '/admin/ajustes' },
  ];

  constructor(
    private usuariosService: UsuariosService,
    private modal: ModalService,
    private messages: MessagesService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.syncActiveRoute(this.router.url);

    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => this.syncActiveRoute(event.urlAfterRedirects));
  }

  private syncActiveRoute(url: string): void {
    const index = this.navItems.findIndex((item) => item.route === url);
    if (index !== -1) this.activeIndex = index;
  }

  protected selectItem(index: number): void {
    const item = this.navItems[index];
    if (!item) return;

    if (index !== this.activeIndex) {
      this.activeIndex = index;
      this.isMoving = true;
      clearTimeout(this.moveTimeout);
      this.moveTimeout = setTimeout(() => (this.isMoving = false), 480);
    }

    this.router.navigate([item.route]);
  }

  protected cerrarSesion(): void {
    this.messages.mensajeConfirmacionCustom('¿Está seguro de cerrar sesión?', 'question', 'Cerrar sesión'
    ).then(res => {
      if (!res.isConfirmed) return;

      this.messages.mensajeEsperar();

      this.usuariosService.cerrarSesion().subscribe({
        next: (respuesta: any) => {
          this.messages.mensajeGenerico(
            respuesta.mensaje, 'success', 'Cerrar sesión',
          );

          localStorage.clear();
          this.router.navigate(['/login']);
        },
        error: (error: any) => {
          this.messages.mensajeGenerico(
            error?.error?.mensaje || 'Ocurrió un error al cerrar sesión.',
            'error'
          );

          localStorage.clear();
          this.router.navigate(['/login']);
        }
      });
    });
  }

  // Física Motion 3D + halo magnético siguiendo el cursor
  @HostListener('mousemove', ['$event'])
  onMouseMove(e: MouseEvent): void {
    const el = this.navDock?.nativeElement;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;

    el.style.setProperty('--cx', `${relX}px`);
    el.style.setProperty('--cy', `${relY}px`);

    const normX = (relX - rect.width / 2) / (rect.width / 2);
    const normY = (relY - rect.height / 2) / (rect.height / 2);
    el.style.transform = `perspective(1400px) rotateY(${normX * 1.4}deg) rotateX(${-normY * 3.5}deg)`;
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    const el = this.navDock?.nativeElement;
    if (el) {
      el.style.transform = 'perspective(1400px) rotateY(0deg) rotateX(0deg)';
    }
  }
}