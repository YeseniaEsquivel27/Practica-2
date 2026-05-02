import { Component, inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MATERIAL_IMPORTS } from '../../../shared/material-imports';
import { EquipoCliente } from '../../../models/equipo-cliente.model';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Cliente } from '../../../models/cliente.model';
import { ClienteService } from '../../../services/cliente-service';

@Component({
  selector: 'app-equipo-form',
  imports: [...MATERIAL_IMPORTS, ReactiveFormsModule],
  templateUrl: './equipo-form.html',
  styleUrl: './equipo-form.scss',
})
export class EquipoForm implements OnInit {
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<EquipoForm>);
  private clienteService = inject(ClienteService);
  data = inject(MAT_DIALOG_DATA) as { equipo: EquipoCliente | null; isModificar: boolean };

  clientes: Cliente[] = [];
  estados = ['recibido', 'diagnostico', 'reparacion', 'entregado'];

  form = this.fb.group({
    clienteId: [this.data.equipo?.clienteId || null, [Validators.required, Validators.min(1)]],
    tipoEquipo: [this.data.equipo?.tipoEquipo || '', [Validators.required, Validators.maxLength(100)]],
    marca: [this.data.equipo?.marca || '', [Validators.required, Validators.maxLength(100)]],
    modelo: [this.data.equipo?.modelo || '', [Validators.required, Validators.maxLength(100)]],
    serie: [this.data.equipo?.serie || '', [Validators.required, Validators.maxLength(100)]],
    descripcionFalla: [this.data.equipo?.descripcionFalla || '', [Validators.maxLength(500)]],
    fechaIngreso: [this.data.equipo?.fechaIngreso || this.getTodayDate(), [Validators.required]],
    estadoEquipo: [this.data.equipo?.estadoEquipo || 'recibido', [Validators.required]],
  });

  constructor() {
    if (!this.data.isModificar && this.data.equipo) {
      this.form.disable();
    }
  }

  ngOnInit(): void {
    this.clienteService.getClientes().subscribe({
      next: (clientes) => {
        this.clientes = clientes.filter((cliente) => cliente.activo !== false);
        this.syncSelectedCliente();
      },
      error: () => {
        this.clientes = [];
      },
    });
  }

  compareSelectValues(optionValue: unknown, controlValue: unknown): boolean {
    if (optionValue == null || controlValue == null) {
      return optionValue === controlValue;
    }

    return String(optionValue) === String(controlValue);
  }

  private syncSelectedCliente(): void {
    const clienteId = this.form.controls.clienteId.value;
    if (clienteId) {
      this.form.controls.clienteId.setValue(Number(clienteId), { emitEvent: false });
    }
  }

  private getTodayDate(): string {
    return new Date().toISOString().split('T')[0];
  }

  guardar() {
    if (this.form.valid) {
      this.dialogRef.close(this.form.value as Omit<EquipoCliente, 'id' | 'activo'>);
    }
  }
}
