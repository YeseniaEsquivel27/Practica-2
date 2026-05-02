import { AfterViewInit, Component, inject, OnInit, ViewChild } from '@angular/core';
import { ClienteService } from '../../../services/cliente-service';
import { Cliente } from '../../../models/cliente.model';
import { MATERIAL_IMPORTS } from '../../../shared/material-imports';
import { MatTable, MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ClienteForm } from '../cliente-form/cliente-form';

@Component({
  selector: 'app-lista-cliente',
  imports: [...MATERIAL_IMPORTS],
  templateUrl: './lista-cliente.html',
  styleUrl: './lista-cliente.scss',
})
export class ListaCliente implements OnInit, AfterViewInit {
  private clienteService = inject(ClienteService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  displayedColumns: string[] = ['id', 'identificacion', 'nombre', 'acciones'];
  dataSource = new MatTableDataSource<Cliente>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatTable) table!: MatTable<Cliente>;

  ngOnInit(): void {
    this.loadClientes();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  loadClientes(): void {
    this.clienteService.getClientes().subscribe({
      next: (data) => {
        this.dataSource.data = data;
        this.table?.renderRows();
      },
      error: () => this.snackBar.open('Error al cargar los clientes', 'Cerrar', { duration: 3000 }),
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    this.dataSource.paginator?.firstPage();
  }

  createModificaCliente(cliente: Cliente | null, isMod: boolean): void {
    const dialogRef = this.dialog.open(ClienteForm, {
      width: '600px',
      data: { cliente, isModificar: isMod },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (!result) return;

      if (isMod && cliente) {
        this.clienteService.modificarCliente({ ...result, id: cliente.id, activo: cliente.activo }).subscribe({
          next: () => {
            this.snackBar.open('Cliente actualizado correctamente', 'Cerrar', { duration: 3000 });
            this.loadClientes();
          },
          error: () => this.snackBar.open('Error al actualizar el cliente', 'Cerrar', { duration: 3000 }),
        });
      } else {
        this.clienteService.createCliente(result).subscribe({
          next: () => {
            this.snackBar.open('Cliente creado correctamente', 'Cerrar', { duration: 3000 });
            this.loadClientes();
          },
          error: () => this.snackBar.open('Error al crear el cliente', 'Cerrar', { duration: 3000 }),
        });
      }
    });
  }

  eliminarCliente(cliente: Cliente): void {
    if (confirm(`¿Estás seguro de eliminar al cliente "${cliente.nombre}"?`)) {
      this.clienteService.eliminarCliente(cliente.id).subscribe({
        next: () => {
          this.snackBar.open('Cliente eliminado correctamente', 'Cerrar', { duration: 3000 });
          this.loadClientes();
        },
        error: () => this.snackBar.open('Error al eliminar el cliente', 'Cerrar', { duration: 3000 }),
      });
    }
  }
}
