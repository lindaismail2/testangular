import { Component, OnInit } from '@angular/core';
import { User } from '../models/user';
import { UserService } from '../user-linda-ismail.service';

@Component({
  selector: 'app-user-list-linda-ismail',
  templateUrl: './user-list-linda-ismail.component.html',
  styleUrls: ['./user-list-linda-ismail.component.css']
})
export class UserListLindaIsmailComponent implements OnInit {

  users: User[] = [];

  form: User = {
    id: 0,
    name: '',
    email: '',
    role: '',
    status: ''
  };

  isEdit = false;
  editingId: number | null = null;

  loading = false;
  error = '';

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.error = '';

    this.userService.getUsers().subscribe({
      next: (data) => {
        this.users = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = this.extractError(err);
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
    if (!this.form.name || !this.form.email || !this.form.role || !this.form.status) {
      return;
    }

    this.loading = true;
    this.error = '';

    if (this.isEdit && this.editingId !== null) {
      this.userService.updateUser(this.editingId, this.form).subscribe({
        next: () => {
          this.loadUsers();
          this.resetForm();
        },
        error: (err) => {
          this.error = this.extractError(err);
          this.loading = false;
        }
      });
    } else {
      const payload: User = { ...this.form, id: 0 };

      this.userService.addUser(payload).subscribe({
        next: () => {
          this.loadUsers();
          this.resetForm();
        },
        error: (err) => {
          this.error = this.extractError(err);
          this.loading = false;
        }
      });
    }
  }

  editUser(u: User): void {
    this.isEdit = true;
    this.editingId = u.id;
    this.form = { ...u };
  }

  cancelEdit(): void {
    this.resetForm();
  }

  deleteUser(id: number): void {
    const ok = confirm('Delete this user?');
    if (!ok) return;

    this.loading = true;
    this.error = '';

    this.userService.deleteUser(id).subscribe({
      next: () => {
        this.loadUsers();
        if (this.editingId === id) this.resetForm();
      },
      error: (err) => {
        this.error = this.extractError(err);
        this.loading = false;
      }
    });
  }

  private resetForm(): void {
    this.form = {
      id: 0,
      name: '',
      email: '',
      role: '',
      status: ''
    };
    this.isEdit = false;
    this.editingId = null;
    this.loading = false;
    this.error = '';
  }

  private extractError(err: any): string {
    if (err?.error?.message) return err.error.message;
    if (typeof err?.error === 'string') return err.error;
    if (err?.message) return err.message;
    return 'Something went wrong.';
  }
}
