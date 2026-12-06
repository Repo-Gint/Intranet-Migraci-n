import { CommonModule } from '@angular/common';
import { Component, ElementRef, HostListener, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ModalService } from '../../admin/services/modal/modal';
import { MessagesService } from '../../admin/services/messages/messages';
import { LoginService } from '../services/login';

@Component({
  imports: [CommonModule, ReactiveFormsModule],
  standalone: true,
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login implements OnInit {
  @ViewChild('loginCard') loginCard!: ElementRef<HTMLElement>;

  protected formLogin!: FormGroup;
  protected showPassword = false;
  protected isLoading = false;

  constructor(
    private modal:        ModalService,
    private messages:     MessagesService,
    private loginService: LoginService,
    private fb:           FormBuilder,
    private router:       Router,
  ) {}

  ngOnInit(): void {
    this.crearFormLogin();
  }

  private crearFormLogin(): void {
    this.formLogin = this.fb.group({
      busines_mail: [null, [Validators.required, Validators.email, Validators.pattern('[a-zA-Zá-úÁ-Ú0-9 .,-_:@#$%&+{}()?¿!¡\n]*')]],
      password:     [null, [Validators.required, Validators.pattern('[a-zA-Zá-úÁ-Ú0-9 .,-_:@#$%&+{}()?¿!¡\n]*')]]
    });
  }

  protected togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  @HostListener('document:mousemove', ['$event'])
  onMouseMove(e: MouseEvent): void {
    if (!this.loginCard?.nativeElement || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const card = this.loginCard.nativeElement;
    const rect = card.getBoundingClientRect();

    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${relX}px`);
    card.style.setProperty('--mouse-y', `${relY}px`);

    const x = (relX - rect.width / 2) / (rect.width / 2);
    const y = (relY - rect.height / 2) / (rect.height / 2);
    card.style.transform = `perspective(1100px) rotateY(${x * 3.5}deg) rotateX(${-y * 3.5}deg)`;
  }

  @HostListener('document:mouseleave')
  onMouseLeave(): void {
    if (this.loginCard?.nativeElement) {
      this.loginCard.nativeElement.style.transform = 'perspective(1100px) rotateY(0deg) rotateX(0deg)';
    }
  }

  protected campoInvalido(campo: string): boolean {
    const control = this.formLogin.get(campo);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  protected iniciarSesion(): void {
    if (this.formLogin.invalid) {
      this.formLogin.markAllAsTouched();
      this.messages.mensajeGenerico(
        'Aún hay campos vacíos o que no cumplen con la estructura correcta',
        'info',
        'Los campos requeridos están marcados con un *'
      );
      return;
    }

    const credenciales = {
      busines_mail: this.formLogin.value.busines_mail,
      password:     this.formLogin.value.password,
    };

    this.isLoading = true;
    this.messages.mensajeEsperar();

    this.loginService.login(credenciales).toPromise().then(
      (respuesta: any) => {
        this.isLoading = false;

        if (respuesta.success === 204 || respuesta.success === false) {
          this.messages.mensajeGenerico(
            respuesta.mensaje,
            'warning',
            respuesta.title
          );
          return;
        }

        if (respuesta.token) {
          localStorage.setItem('token_orden_gitlatam', respuesta.token);
          if (respuesta.usuarios) localStorage.setItem('usuario', JSON.stringify(respuesta.usuarios));
          if (respuesta.permisos) localStorage.setItem('permisos', JSON.stringify(respuesta.permisos));
        }

        this.messages.cerrarMensajes();
        this.router.navigate(['/admin']);
      },
      () => {
        this.isLoading = false;
        this.messages.cerrarMensajes();
        this.messages.mensajeGenerico(
          'Ocurrió un error al Iniciar Sesión',
          'error'
        );
      }
    );
  }
}