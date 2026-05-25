import { Component, inject, OnInit, signal } from '@angular/core';
import { LucideAngularModule } from "lucide-angular";
import { UserService } from '../../core/services/user/user-service';
import { UserModel } from '../../models/user-model';
import { forkJoin, map, Observable, tap } from 'rxjs';
import { AsyncPipe, CommonModule } from '@angular/common';
import { ImportUsersModal } from './components/import-users-modal/import-users-modal';

@Component({
  selector: 'app-admin-users-page',
  imports: [LucideAngularModule, AsyncPipe, CommonModule, ImportUsersModal],
  templateUrl: './admin-users-page.html',
})
export class AdminUsersPage implements OnInit {
  isCollapsed = false;
  selectedUserIds = signal<Set<number>>(new Set());
  isImportModalOpen = signal(false);
  isDeleteConfirmOpen = signal(false);
  pendingDeleteIds = signal<number[]>([]);
  isDeleting = signal(false);
  private readonly userService = inject(UserService);
  users$!: Observable<UserModel[] | undefined>;

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.users$ = this.userService.getAllUsers().pipe(
      map(response => response.users),
      tap(users => console.log(users))
    );
  }

  onImported(): void {
    this.loadUsers();
  }

  requestDeleteUser(userId: number): void {
    this.pendingDeleteIds.set([userId]);
    this.isDeleteConfirmOpen.set(true);
  }

  requestDeleteSelected(): void {
    const ids = Array.from(this.selectedUserIds());
    if (ids.length === 0) return;
    this.pendingDeleteIds.set(ids);
    this.isDeleteConfirmOpen.set(true);
  }

  confirmDelete(): void {
    const ids = this.pendingDeleteIds();
    if (ids.length === 0) return;
    this.isDeleting.set(true);
    forkJoin(ids.map(id => this.userService.deleteUser(id))).subscribe({
      next: () => {
        const newSelection = new Set(this.selectedUserIds());
        ids.forEach(id => newSelection.delete(id));
        this.selectedUserIds.set(newSelection);
        this.isDeleting.set(false);
        this.isDeleteConfirmOpen.set(false);
        this.pendingDeleteIds.set([]);
        this.loadUsers();
      },
      error: () => {
        this.isDeleting.set(false);
      },
    });
  }

  cancelDelete(): void {
    this.isDeleteConfirmOpen.set(false);
    this.pendingDeleteIds.set([]);
  }

  getRoleBadgeClass(roleName: string): string {
    const colorMap: Record<string, string> = {
      'Étudiant': 'bg-blue-100 text-blue-800',
      'Enseignant': 'bg-green-100 text-green-800',
      'Admin': 'bg-red-100 text-red-800',
      'Direction': 'bg-purple-100 text-purple-800',
      'Resp. pédagogique': 'bg-amber-100 text-amber-800',
      'Secrétariat': 'bg-cyan-100 text-cyan-800',
    };
    return colorMap[roleName] || 'bg-gray-100 text-gray-800';
  }

  formatRoles(roles: any[] | undefined): string {
    if (!roles || roles.length === 0) {
      return 'Aucun rôle';
    }
    return roles.map(r => r.name).join(', ');
  }

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }

  toggleSelectAll(users: UserModel[] | undefined | null) {
    if (!users || users.length === 0) return;
    
    const allSelected = this.areAllSelected(users);
    const newSelection = new Set(this.selectedUserIds());
    
    if (allSelected) {
      users.forEach(user => newSelection.delete(user.id));
    } else {
      users.forEach(user => newSelection.add(user.id));
    }
    
    this.selectedUserIds.set(newSelection);
  }

  toggleSelectUser(userId: number) {
    const newSelection = new Set(this.selectedUserIds());
    if (newSelection.has(userId)) {
      newSelection.delete(userId);
    } else {
      newSelection.add(userId);
    }
    this.selectedUserIds.set(newSelection);
  }

  isUserSelected(userId: number): boolean {
    return this.selectedUserIds().has(userId);
  }

  areAllSelected(users: UserModel[] | undefined | null): boolean {
    if (!users || users.length === 0) return false;
    return users.every(user => this.selectedUserIds().has(user.id));
  }

}
