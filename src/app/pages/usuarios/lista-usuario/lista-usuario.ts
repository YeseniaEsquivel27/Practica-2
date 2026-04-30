import { AfterViewInit, Component, inject, OnInit, ViewChild } from '@angular/core';
import { UsuarioService } from '../../../services/usuario-service';
import { Usuario } from '../../../models/usuario.model';
import { MATERIAL_IMPORTS } from '../../../shared/material-imports';
import { MatTable, MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UsuarioForm } from '../usuario-form/usuario-form';

@Component({
  selector: 'app-lista-usuario',
  imports: [...MATERIAL_IMPORTS],
  templateUrl: './lista-usuario.html',
  styleUrl: './lista-usuario.scss',
})
export class ListaUsuario implements OnInit, AfterViewInit {
  usuarios: Usuario[] = [];
  private usuarioService = inject(UsuarioService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  displayedColumns: string[] = ['id', 'username', 'role', 'acciones'];
  dataSource = new MatTableDataSource<Usuario>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatTable) table!: MatTable<Usuario>;

  ngOnInit(): void {
    this.loadUsuarios();
  }

  loadUsuarios(): void {
    this.usuarioService.getUsuarios().subscribe({
      next: (data) => {
        this.dataSource.data = data;
        this.table.renderRows();
      },
      error: (error) => {
        console.error('Error al cargar los usuarios:', error);
        this.snackBar.open('Error al cargar los usuarios', 'Cerrar', { duration: 3000 });
      },
    });
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  createModificaUsuario(usuario: Usuario | null, isMod: boolean): void {
    const dialogRef = this.dialog.open(UsuarioForm, {
      width: '600px',
      height: '800px',
      data: { usuario, isModificar: isMod },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (!result) {
        return;
      }

      if (isMod && usuario) {
        this.usuarioService.modificarUsuario(result).subscribe({
          next: (data) => {
            console.log('Usuario actualizado:', data);
            this.snackBar.open('Usuario actualizado correctamente', 'Cerrar', { duration: 3000 });
            this.loadUsuarios();
          },
          error: (error) => {
            console.error('Error al actualizar el usuario:', error);
            this.snackBar.open('Error al actualizar el usuario', 'Cerrar', { duration: 3000 });
          },
        });
      } else {
        this.usuarioService.createUsuario(result).subscribe({
          next: (data) => {
            console.log('Usuario creado:', data);
            this.snackBar.open('Usuario creado correctamente', 'Cerrar', { duration: 3000 });
            this.loadUsuarios();
          },
          error: (error) => {
            console.error('Error al crear el usuario:', error);
            this.snackBar.open('Error al crear el usuario', 'Cerrar', { duration: 3000 });
          },
        });
      }
    });
  }

  eliminarUsuario(usuario: Usuario): void {
    if (confirm(`¿Estás seguro de que deseas eliminar al usuario ${usuario.username}?`)) {
      this.usuarioService.eliminarUsuario(usuario.id).subscribe({
        next: () => {
          console.log('Usuario eliminado:', usuario.id);
          this.snackBar.open('Usuario eliminado correctamente', 'Cerrar', { duration: 3000 });
          this.loadUsuarios();
        },
        error: (error) => {
          console.error('Error al eliminar el usuario:', error);
          this.snackBar.open('Error al eliminar el usuario', 'Cerrar', { duration: 3000 });
        },
      });
    }
  }
}
