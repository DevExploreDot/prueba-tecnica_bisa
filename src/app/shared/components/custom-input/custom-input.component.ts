import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-custom-input',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './custom-input.component.html',
  styleUrl: './custom-input.component.scss'
})
export class CustomInputComponent {
@Input() label: string = '';
  @Input() type: string = 'text'; // Puede recibir 'text', 'number', 'date', etc.
  @Input() control!: FormControl;
  @Input() placeholder: string = '';
  @Input() errorMessage: string = 'Este campo es requerido';
}
