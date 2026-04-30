import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MATERIAL_IMPORTS } from '../../../shared/material-imports';
import { Usuario } from '../../../models/usuario.model';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-usuario-form',
  imports: [...MATERIAL_IMPORTS, ReactiveFormsModule],
  templateUrl: './usuario-form.html',
  styleUrl: './usuario-form.scss',
})
export class UsuarioForm {
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<UsuarioForm>);
  data = inject(MAT_DIALOG_DATA) as { usuario: Usuario | null; isModificar: boolean };

  hidePassword = true;
  roles = ['user', 'admin'];  // En minúsculas como están en la enum del backend

  form = this.fb.group({
    username: [
      this.data.usuario?.username || '',
      [Validators.required, Validators.email, Validators.minLength(6), Validators.maxLength(100)],
    ],
    password: [
      this.data.usuario?.password || '',
      this.data.isModificar
        ? []
        : [Validators.required, Validators.minLength(6), Validators.maxLength(100)],
    ],
    role: [
      this.data.usuario?.role || 'user',
      [Validators.required],
    ],
  });

  constructor() {
    console.log('Datos recibidos:', this.data);
    if (!this.data.isModificar && this.data.usuario) {
      this.form.disable();
    }
  }

  togglePasswordVisibility() {
    this.hidePassword = !this.hidePassword;
  }

  guardar() {
    if (this.form.valid) {
      const usuarioData = this.form.value as Omit<Usuario, 'id'>;
      console.log('Datos a guardar:', usuarioData);
      this.dialogRef.close(usuarioData);
    }
  }
}
