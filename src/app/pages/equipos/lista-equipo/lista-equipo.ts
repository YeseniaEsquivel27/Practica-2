import { AfterViewInit, Component, inject, OnInit, ViewChild } from '@angular/core';
import { EquipoClienteService } from '../../../services/equipo-cliente-service';
import { EquipoCliente } from '../../../models/equipo-cliente.model';
import { MATERIAL_IMPORTS } from '../../../shared/material-imports';
import { MatTable, MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { EquipoForm } from '../equipo-form/equipo-form';

@Component({
  selector: 'app-lista-equipo',
  imports: [...MATERIAL_IMPORTS],
  templateUrl: './lista-equipo.html',
  styleUrl: './lista-equipo.scss',
})
export class ListaEquipo implements OnInit, AfterViewInit {
  private equipoService = inject(EquipoClienteService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  displayedColumns: string[] = ['id', 'clienteId', 'tipoEquipo', 'estadoEquipo', 'acciones'];
  dataSource = new MatTableDataSource<EquipoCliente>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatTable) table!: MatTable<EquipoCliente>;

  ngOnInit(): void {
    this.loadEquipos();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  loadEquipos(): void {
    this.equipoService.getEquipos().subscribe({
      next: (data) => {
        this.dataSource.data = data;
        this.table?.renderRows();
      },
      error: () => this.snackBar.open('Error al cargar los equipos', 'Cerrar', { duration: 3000 }),
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    this.dataSource.paginator?.firstPage();
  }

  createModificaEquipo(equipo: EquipoCliente | null, isMod: boolean): void {
    const dialogRef = this.dialog.open(EquipoForm, {
      width: '700px',
      data: { equipo, isModificar: isMod },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (!result) return;

      if (isMod && equipo) {
        this.equipoService.modificarEquipo({ ...result, id: equipo.id, activo: equipo.activo }).subscribe({
          next: () => {
            this.snackBar.open('Equipo actualizado correctamente', 'Cerrar', { duration: 3000 });
            this.loadEquipos();
          },
          error: () => this.snackBar.open('Error al actualizar el equipo', 'Cerrar', { duration: 3000 }),
        });
      } else {
        this.equipoService.createEquipo(result).subscribe({
          next: () => {
            this.snackBar.open('Equipo creado correctamente', 'Cerrar', { duration: 3000 });
            this.loadEquipos();
          },
          error: () => this.snackBar.open('Error al crear el equipo', 'Cerrar', { duration: 3000 }),
        });
      }
    });
  }

  eliminarEquipo(equipo: EquipoCliente): void {
    if (confirm(`¿Estás seguro de eliminar el equipo "${equipo.serie}"?`)) {
      this.equipoService.eliminarEquipo(equipo.id).subscribe({
        next: () => {
          this.snackBar.open('Equipo eliminado correctamente', 'Cerrar', { duration: 3000 });
          this.loadEquipos();
        },
        error: () => this.snackBar.open('Error al eliminar el equipo', 'Cerrar', { duration: 3000 }),
      });
    }
  }
}
