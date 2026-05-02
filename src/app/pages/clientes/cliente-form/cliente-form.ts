import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MATERIAL_IMPORTS } from '../../../shared/material-imports';
import { Cliente } from '../../../models/cliente.model';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-cliente-form',
  imports: [...MATERIAL_IMPORTS, ReactiveFormsModule],
  templateUrl: './cliente-form.html',
  styleUrl: './cliente-form.scss',
})
export class ClienteForm {
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<ClienteForm>);
  data = inject(MAT_DIALOG_DATA) as { cliente: Cliente | null; isModificar: boolean };

  form = this.fb.group({
    identificacion: [
      this.data.cliente?.identificacion || '',
      [Validators.required, Validators.maxLength(50)],
    ],
    nombre: [this.data.cliente?.nombre || '', [Validators.required, Validators.maxLength(150)]],
    telefono: [this.data.cliente?.telefono || '', [Validators.required, Validators.maxLength(30)]],
    email: [
      this.data.cliente?.email || '',
      [Validators.required, Validators.email, Validators.maxLength(100)],
    ],
    direccion: [
      this.data.cliente?.direccion || '',
      [Validators.required, Validators.maxLength(255)],
    ],
  });

  constructor() {
    if (!this.data.isModificar && this.data.cliente) {
      this.form.disable();
    }
  }

  guardar() {
    if (this.form.valid) {
      this.dialogRef.close(this.form.value as Omit<Cliente, 'id' | 'activo'>);
    }
  }
}
