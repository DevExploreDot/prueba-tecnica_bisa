import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { GithubRepo } from '../../core/models/postulante.model';
import { GithubService } from '../../core/services/github.service';
import { ageValidator } from '../../shared/validators/age.validator';
import { CommonModule } from '@angular/common';
import { CustomInputComponent } from '../../shared/components/custom-input/custom-input.component';

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CustomInputComponent],
  templateUrl: './registration.component.html',
  styleUrl: './registration.component.scss',
})
export class RegistrationComponent implements OnInit {
  registrationForm!: FormGroup;
  repositories: GithubRepo[] = []; // Tipado fuerte
  selectedRepos: GithubRepo[] = []; // Tipado fuerte
  isSubmitting: boolean = false; // Para controlar el estado de envío
  constructor(
    private fb: FormBuilder,
    private githubService: GithubService,
  ) {}

  ngOnInit() {
    this.registrationForm = this.fb.group({
      nombres: ['', Validators.required],
      apellidos: ['', Validators.required],
      ci: ['', [Validators.required, Validators.pattern('^[0-9]*$')]],
      expedicion: ['', Validators.required],
      celular: ['', [Validators.required, Validators.pattern('^[0-9]*$')]],
      direccion: ['', Validators.required],
      githubUser: ['', Validators.required],
      fechaNacimiento: ['', [Validators.required, ageValidator()]],
    });
  }

  searchRepos(): void {
    const user = this.registrationForm.get('githubUser')?.value;
    if (user) {
      this.githubService.getUserRepository(user).subscribe({
        next: (repos) => (this.repositories = repos),
        error: (err) => console.error('Error fetching repos:', err),
      });
    }
  }

  toggleRepo(repo: GithubRepo): void {
    const index = this.selectedRepos.findIndex((r) => r.id === repo.id);

    if (index > -1) {
      this.selectedRepos.splice(index, 1);
    } else {
      // Solo permitimos agregar si no ha llegado al límite de 2
      if (this.selectedRepos.length < 2) {
        this.selectedRepos.push(repo);
      } else {
        alert('Solo puedes seleccionar un máximo de 2 repositorios.');
      }
    }
  }
onSubmit(): void {
  if (this.registrationForm.valid && this.selectedRepos.length > 0) {
    const rawData = this.registrationForm.value;

    // Formateamos los repositorios para el cuerpo del correo
    const repoList = this.selectedRepos
      .map((r) => `- ${r.name}: ${r.html_url}`)
      .join('\n');

    const destinatario = 'senauluquipas@gmail.com';
    const asunto = `Postulación Hackathon - ${rawData.nombres} ${rawData.apellidos}`;

    const cuerpo = `
Resumen de Postulación:
-----------------------
Nombre Completo: ${rawData.nombres} ${rawData.apellidos}
CI: ${rawData.ci} ${rawData.expedicion}
Celular: ${rawData.celular}
GitHub: https://github.com/${rawData.githubUser}

Repositorios Seleccionados:
${repoList}
    `.trim();

    // Codificamos los textos para que la URL sea válida
    const encodedSubject = encodeURIComponent(asunto);
    const encodedBody = encodeURIComponent(cuerpo);

    // URL específica para redactar en Gmail web
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${destinatario}&su=${encodedSubject}&body=${encodedBody}`;

    // Abrimos en una PESTAÑA NUEVA
    window.open(gmailUrl, '_blank');

    // Opcional: Limpiamos el formulario después de abrir la pestaña
    alert('Se ha abierto una nueva pestaña de Gmail para completar el envío.');
    this.registrationForm.reset();
    this.selectedRepos = [];
    this.repositories = [];

  } else if (this.selectedRepos.length === 0) {
    alert('Debe seleccionar al menos 1 repositorio de GitHub.');
  }
}

  get nombres() {
    return this.registrationForm.get('nombres') as FormControl;
  }
  get apellidos() {
    return this.registrationForm.get('apellidos') as FormControl;
  }
  get fechaNacimiento() {
    return this.registrationForm.get('fechaNacimiento') as FormControl;
  }
  get ci() {
    return this.registrationForm.get('ci') as FormControl;
  }
  get expedicion() {
    return this.registrationForm.get('expedicion') as FormControl;
  }
  get direccion() {
    return this.registrationForm.get('direccion') as FormControl;
  }
  get celular() {
    return this.registrationForm.get('celular') as FormControl;
  }
  get githubUser() {
    return this.registrationForm.get('githubUser') as FormControl;
  }
}
