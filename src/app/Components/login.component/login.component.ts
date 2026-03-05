import { Component, inject, OnInit, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import { loginUsuarioInterface, UsuarioInterface } from '../../Interfaces/usuario.interface';
import { LoginService } from '../../Services/login.service';

@Component({
  selector: 'app-login.component',
  imports: [RouterLink, FormField, FormField],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent implements OnInit{
  router = inject(Router);
  loginService = inject(LoginService);
  usuarios= signal<UsuarioInterface[]>([]);
  entrar=signal(false)

  usuariosModel = signal<loginUsuarioInterface>({
    usuario: '',
    contrasena: ''
  })
  usuariosForm = form(this.usuariosModel);

  ngOnInit(): void {
    this.loginService.getUsuarios().subscribe((data)=>
    {
      this.usuarios.set(data)
    })
  }

  Submit(){
    const formData = this.usuariosModel();
    this.loginService.login(formData).subscribe({
      next: (response: any) => {
        // Si el éxito es verdadero, navegamos
        console.log(response)
        if (response.succes == true) {
          console.log(response.mensaje);
          this.router.navigate(['/dashboard']);
        } else {
          // Si el backend responde éxito: false (ej. credenciales incorrectas)
          alert(response.mensaje);
        }
      },
      error: (err) => {
        // Aquí atrapas los errores HTTP (como el 400 Bad Request)
        // Si el servidor envía un JSON en el error, lo leemos de err.error
        if (err.error && err.error.mensaje) {
          alert(err.error.mensaje);
        } else {
          alert("Ocurrió un error inesperado.");
        }
      }
    });
  }
  toggle(){
    this.entrar.set(!this.entrar());
    console.log(this.entrar());
  }
}
