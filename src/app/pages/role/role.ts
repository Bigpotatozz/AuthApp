import { Component, inject } from '@angular/core';
import { RoleForm } from '../../components/role-form/role-form';
import { RoleS } from '../../services/role';
import { Auth } from '../../services/auth';
import { RoleCreateRequest } from '../../interfaces/role-create-request';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpErrorResponse } from '@angular/common/http';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { AsyncPipe, CommonModule } from '@angular/common';
import { RoleList } from '../../components/role-list/role-list';
import { BehaviorSubject } from 'rxjs';

@Component({
  selector: 'app-role',
  imports: [
    RoleForm,
    MatFormFieldModule,
    MatSelectModule,
    AsyncPipe,
    CommonModule,
    RoleList,
  ],
  templateUrl: './role.html',
  styleUrl: './role.css',
})
export class Role {
  roleService = inject(RoleS);
  authService = inject(Auth);
  errorMessage = '';
  role: RoleCreateRequest = {} as RoleCreateRequest;

  private rolesSubject = new BehaviorSubject<any[]>([]);
  roles$ = this.rolesSubject.asObservable();

  users$ = this.authService.getAll();
  selectedUser: string = '';
  selectedRole: string = '';

  snackBar = inject(MatSnackBar);

  ngOnInit() {
    this.loadRoles();
  }

  private loadRoles() {
    this.roleService.getRoles().subscribe({
      next: (roles) => {
        this.rolesSubject.next(roles);
      },
      error: (error) => {
        console.error('Error loading roles:', error);
      },
    });
  }

  createRole(role: RoleCreateRequest) {
    this.roleService.createRole(role).subscribe({
      next: (response: { message: string }) => {
        this.loadRoles();
        this.snackBar.open('Role Created Successfully', 'Ok', {
          duration: 3000,
        });
      },
      error: (error: HttpErrorResponse) => {
        if (error.status == 400) {
          this.errorMessage = error.error;
        }
      },
    });
  }

  deleteRole(id: string) {
    this.roleService.delete(id).subscribe({
      next: (response) => {
        this.loadRoles();
        this.snackBar.open('Role Deleted Successfully', 'Close', {
          duration: 3000,
        });
      },
      error: (error: HttpErrorResponse) => {
        this.snackBar.open(error.message, 'Close', {
          duration: 3000,
        });
      },
    });
  }

  assignRole() {
    this.roleService
      .assignRole(this.selectedUser, this.selectedRole)
      .subscribe({
        next: (response) => {
          this.loadRoles();
          this.snackBar.open('Role Assign Successfully', 'Close', {
            duration: 3000,
          });
        },
        error: (error: HttpErrorResponse) => {
          this.snackBar.open(error.message, 'Close', {
            duration: 3000,
          });
        },
      });
  }
}
