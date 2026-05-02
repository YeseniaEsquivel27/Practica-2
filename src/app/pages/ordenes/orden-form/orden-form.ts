import { Component, inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MATERIAL_IMPORTS } from '../../../shared/material-imports';
import { OrdenServicio } from '../../../models/orden-servicio.model';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Cliente } from '../../../models/cliente.model';
import { EquipoCliente } from '../../../models/equipo-cliente.model';
import { Usuario } from '../../../models/usuario.model';
import { ClienteService } from '../../../services/cliente-service';
import { EquipoClienteService } from '../../../services/equipo-cliente-service';
import { UsuarioService } from '../../../services/usuario-service';
import { OrdenServicioService } from '../../../services/orden-servicio-service';
import { AuthService } from '../../../services/authServices';

@Component({
  selector: 'app-orden-form',
  imports: [...MATERIAL_IMPORTS, ReactiveFormsModule],
  templateUrl: './orden-form.html',
  styleUrl: './orden-form.scss',
})
export class OrdenForm implements OnInit {
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<OrdenForm>);
  private clienteService = inject(ClienteService);
  private equipoService = inject(EquipoClienteService);
  private usuarioService = inject(UsuarioService);
  private ordenService = inject(OrdenServicioService);
  private authService = inject(AuthService);
  data = inject(MAT_DIALOG_DATA) as { orden: OrdenServicio | null; isModificar: boolean };

  clientes: Cliente[] = [];
  equipos: EquipoCliente[] = [];
  equiposFiltrados: EquipoCliente[] = [];
  tecnicos: Usuario[] = [];
  estados = ['pendiente', 'proceso', 'finalizado'];
  prioridades = ['baja', 'media', 'alta'];

  form = this.fb.group({
    numeroOrden: [this.data.orden?.numeroOrden || '', [Validators.required, Validators.maxLength(50)]],
    clienteId: [this.data.orden?.clienteId || null, [Validators.required, Validators.min(1)]],
    equipoClienteId: [this.data.orden?.equipoClienteId || null, [Validators.required, Validators.min(1)]],
    tecnicoId: [this.data.orden?.tecnicoId || null, [Validators.required, Validators.min(1)]],
    creadoPor: [this.data.orden?.creadoPor || this.authService.getUsuarioData()?.id || null, [Validators.required, Validators.min(1)]],
    estadoOrden: [this.data.orden?.estadoOrden || 'pendiente', [Validators.required]],
    prioridad: [this.data.orden?.prioridad || 'media', [Validators.required]],
    diagnostico: [this.data.orden?.diagnostico || ''],
    solucion: [this.data.orden?.solucion || ''],
    costoManoObra: [this.data.orden?.costoManoObra || 0, [Validators.required, Validators.min(0)]],
    costoRepuestos: [this.data.orden?.costoRepuestos || 0, [Validators.required, Validators.min(0)]],
    total: [this.data.orden?.total || 0, [Validators.required, Validators.min(0)]],
    fechaCreacion: [this.formatDateTimeInput(this.data.orden?.fechaCreacion) || this.getCurrentDateTimeLocal(), [Validators.required]],
    fechaAsignacion: [this.formatDateTimeInput(this.data.orden?.fechaAsignacion) || ''],
    fechaFinalizacion: [this.formatDateTimeInput(this.data.orden?.fechaFinalizacion) || ''],
  });

  constructor() {
    if (!this.data.isModificar && this.data.orden) {
      this.form.disable();
    }

    this.form.controls.clienteId.valueChanges.subscribe((clienteId) => {
      this.equiposFiltrados = this.equipos.filter((equipo) => equipo.clienteId === Number(clienteId));

      const equipoSeleccionado = this.form.controls.equipoClienteId.value;
      if (
        equipoSeleccionado &&
        !this.equiposFiltrados.some((equipo) => equipo.id === Number(equipoSeleccionado))
      ) {
        this.form.controls.equipoClienteId.setValue(null);
      }
    });

    this.form.controls.tecnicoId.valueChanges.subscribe((tecnicoId) => {
      if (tecnicoId && !this.form.controls.fechaAsignacion.value) {
        this.form.controls.fechaAsignacion.setValue(this.getCurrentDateTimeLocal());
      }
    });

    this.form.controls.estadoOrden.valueChanges.subscribe((estado) => {
      if (estado === 'finalizado' && !this.form.controls.fechaFinalizacion.value) {
        this.form.controls.fechaFinalizacion.setValue(this.getCurrentDateTimeLocal());
      }
    });

    const recalculateTotal = () => {
      const manoObra = Number(this.form.controls.costoManoObra.value || 0);
      const repuestos = Number(this.form.controls.costoRepuestos.value || 0);
      this.form.controls.total.setValue(Number((manoObra + repuestos).toFixed(2)), {
        emitEvent: false,
      });
    };

    this.form.controls.costoManoObra.valueChanges.subscribe(recalculateTotal);
    this.form.controls.costoRepuestos.valueChanges.subscribe(recalculateTotal);
  }

  ngOnInit(): void {
    this.loadCatalogs();
    if (!this.data.orden) {
      this.generateNextOrderNumber();
    }
  }

  compareSelectValues(optionValue: unknown, controlValue: unknown): boolean {
    if (optionValue == null || controlValue == null) {
      return optionValue === controlValue;
    }

    return String(optionValue) === String(controlValue);
  }

  isDetailMode(): boolean {
    return !this.data.isModificar && !!this.data.orden;
  }

  getClienteDetalle(): string {
    const clienteId = Number(this.form.controls.clienteId.value);
    const cliente = this.clientes.find((item) => item.id === clienteId);
    return cliente ? `${cliente.nombre} - ${cliente.identificacion}` : '';
  }

  getEquipoDetalle(): string {
    const equipoId = Number(this.form.controls.equipoClienteId.value);
    const equipo = this.equipos.find((item) => item.id === equipoId);
    return equipo
      ? `${equipo.tipoEquipo} - ${equipo.marca} ${equipo.modelo} - ${equipo.serie}`
      : '';
  }

  getTecnicoDetalle(): string {
    const tecnicoId = Number(this.form.controls.tecnicoId.value);
    const tecnico = this.tecnicos.find((item) => item.id === tecnicoId);
    return tecnico?.username || '';
  }

  private loadCatalogs(): void {
    this.clienteService.getClientes().subscribe({
      next: (clientes) => {
        this.clientes = clientes.filter((cliente) => cliente.activo !== false);
        this.syncSelectedValues();
      },
      error: () => {
        this.clientes = [];
      },
    });

    this.equipoService.getEquipos().subscribe({
      next: (equipos) => {
        this.equipos = equipos.filter((equipo) => equipo.activo !== false);
        const clienteId = Number(this.form.controls.clienteId.value);
        this.equiposFiltrados = clienteId
          ? this.equipos.filter((equipo) => equipo.clienteId === clienteId)
          : this.equipos;
        this.syncSelectedValues();
      },
      error: () => {
        this.equipos = [];
        this.equiposFiltrados = [];
      },
    });

    this.usuarioService.getUsuarios().subscribe({
      next: (usuarios) => {
        this.tecnicos = usuarios.filter(
          (usuario) => usuario.activo !== false && usuario.role === 'tecnico',
        );
        this.syncSelectedValues();
      },
      error: () => {
        this.tecnicos = [];
      },
    });
  }

  private generateNextOrderNumber(): void {
    this.ordenService.getOrdenes().subscribe({
      next: (ordenes) => {
        const max = ordenes.reduce((currentMax, orden) => {
          const match = orden.numeroOrden.match(/(\d+)$/);
          const num = match ? Number(match[1]) : 0;
          return Math.max(currentMax, num);
        }, 0);

        const next = String(max + 1).padStart(4, '0');
        this.form.controls.numeroOrden.setValue(`OS-${next}`);
      },
      error: () => {
        this.form.controls.numeroOrden.setValue(`OS-${Date.now().toString().slice(-4)}`);
      },
    });
  }

  private getCurrentDateTimeLocal(): string {
    const now = new Date();
    const offset = now.getTimezoneOffset();
    const local = new Date(now.getTime() - offset * 60 * 1000);
    return local.toISOString().slice(0, 16);
  }

  private syncSelectedValues(): void {
    const clienteId = this.form.controls.clienteId.value;
    const equipoClienteId = this.form.controls.equipoClienteId.value;
    const tecnicoId = this.form.controls.tecnicoId.value;

    if (clienteId) {
      this.form.controls.clienteId.setValue(Number(clienteId), { emitEvent: false });
    }

    if (clienteId) {
      this.equiposFiltrados = this.equipos.filter((equipo) => equipo.clienteId === Number(clienteId));
    }

    if (
      equipoClienteId &&
      this.equiposFiltrados.some((equipo) => equipo.id === Number(equipoClienteId))
    ) {
      this.form.controls.equipoClienteId.setValue(Number(equipoClienteId), { emitEvent: false });
    }

    if (
      tecnicoId &&
      this.tecnicos.some((tecnico) => tecnico.id === Number(tecnicoId))
    ) {
      this.form.controls.tecnicoId.setValue(Number(tecnicoId), { emitEvent: false });
    }
  }

  private formatDateTimeInput(value?: string): string {
    if (!value) {
      return '';
    }

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return value.slice(0, 16);
    }

    const offset = date.getTimezoneOffset();
    const local = new Date(date.getTime() - offset * 60 * 1000);
    return local.toISOString().slice(0, 16);
  }

  private toIsoString(value?: string | null): string | undefined {
    if (!value) {
      return undefined;
    }

    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
  }

  guardar() {
    if (this.form.valid) {
      const formValue = this.form.getRawValue();

      this.dialogRef.close({
        ...formValue,
        fechaCreacion: this.toIsoString(formValue.fechaCreacion),
        fechaAsignacion: this.toIsoString(formValue.fechaAsignacion),
        fechaFinalizacion: this.toIsoString(formValue.fechaFinalizacion),
      } as Omit<OrdenServicio, 'id' | 'activo'>);
    }
  }
}
