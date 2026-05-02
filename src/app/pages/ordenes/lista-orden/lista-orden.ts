import { AfterViewInit, Component, inject, OnInit, ViewChild } from '@angular/core';
import { OrdenServicioService } from '../../../services/orden-servicio-service';
import { OrdenServicio } from '../../../models/orden-servicio.model';
import { MATERIAL_IMPORTS } from '../../../shared/material-imports';
import { MatTable, MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { OrdenForm } from '../orden-form/orden-form';

@Component({
  selector: 'app-lista-orden',
  imports: [...MATERIAL_IMPORTS],
  templateUrl: './lista-orden.html',
  styleUrl: './lista-orden.scss',
})
export class ListaOrden implements OnInit, AfterViewInit {
  private ordenService = inject(OrdenServicioService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  displayedColumns: string[] = ['id', 'numeroOrden', 'estadoOrden', 'prioridad', 'acciones'];
  dataSource = new MatTableDataSource<OrdenServicio>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatTable) table!: MatTable<OrdenServicio>;

  ngOnInit(): void {
    this.loadOrdenes();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  loadOrdenes(): void {
    this.ordenService.getOrdenes().subscribe({
      next: (data) => {
        this.dataSource.data = data;
        this.table?.renderRows();
      },
      error: () => this.snackBar.open('Error al cargar las órdenes', 'Cerrar', { duration: 3000 }),
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    this.dataSource.paginator?.firstPage();
  }

  createModificaOrden(orden: OrdenServicio | null, isMod: boolean): void {
    const dialogRef = this.dialog.open(OrdenForm, {
      width: '750px',
      data: { orden, isModificar: isMod },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (!result) return;

      if (isMod && orden) {
        this.ordenService.modificarOrden({ ...result, id: orden.id, activo: orden.activo }).subscribe({
          next: () => {
            this.snackBar.open('Orden actualizada correctamente', 'Cerrar', { duration: 3000 });
            this.loadOrdenes();
          },
          error: () => this.snackBar.open('Error al actualizar la orden', 'Cerrar', { duration: 3000 }),
        });
      } else {
        this.ordenService.createOrden(result).subscribe({
          next: () => {
            this.snackBar.open('Orden creada correctamente', 'Cerrar', { duration: 3000 });
            this.loadOrdenes();
          },
          error: () => this.snackBar.open('Error al crear la orden', 'Cerrar', { duration: 3000 }),
        });
      }
    });
  }

  eliminarOrden(orden: OrdenServicio): void {
    if (confirm(`¿Estás seguro de eliminar la orden "${orden.numeroOrden}"?`)) {
      this.ordenService.eliminarOrden(orden.id).subscribe({
        next: () => {
          this.snackBar.open('Orden eliminada correctamente', 'Cerrar', { duration: 3000 });
          this.loadOrdenes();
        },
        error: () => this.snackBar.open('Error al eliminar la orden', 'Cerrar', { duration: 3000 }),
      });
    }
  }
}
