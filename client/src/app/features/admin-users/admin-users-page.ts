import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { LucideAngularModule } from "lucide-angular";
import { UserService } from '../../core/services/user/user-service';
import { UserModel } from '../../models/user-model';
import { forkJoin } from 'rxjs';
import { CommonModule } from '@angular/common';
import { ImportUsersModal } from './components/import-users-modal/import-users-modal';
import { UserTypePipe } from '../../shared/pipes/usertype.pipe';
import { UserType } from '@server/db/generated/enums';

@Component({
  selector: 'app-admin-users-page',
  imports: [LucideAngularModule, CommonModule, ImportUsersModal, UserTypePipe],
  templateUrl: './admin-users-page.html',
})
export class AdminUsersPage implements OnInit {
  isCollapsed = false;
  selectedUserIds = signal<Set<number>>(new Set());
  isImportModalOpen = signal(false);
  isDeleteConfirmOpen = signal(false);
  pendingDeleteIds = signal<number[]>([]);
  isDeleting = signal(false);
  searchQuery = signal('');
  private readonly allUsers = signal<UserModel[]>([]);
  private readonly userService = inject(UserService);

  readonly filteredUsers = computed(() => {
    const query = this.searchQuery().toLowerCase().trim();
    const users = this.allUsers();
    if (!query) return users;
    return users.filter(user => {
      const fullName = `${user.first_name} ${user.last_name}`.toLowerCase();
      const roles = user.roles?.map(r => r.name.toLowerCase()).join(' ') ?? '';
      return (
        fullName.includes(query) ||
        user.school_email.toLowerCase().includes(query) ||
        (user.personal_email ?? '').toLowerCase().includes(query) ||
        roles.includes(query)
      );
    });
  });

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.userService.getAllUsers().subscribe(response => {
      this.allUsers.set(response.users ?? []);
    });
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
      [UserType.Student]: 'bg-blue-100 text-blue-800',
      [UserType.Teacher]: 'bg-green-100 text-green-800',
      [UserType.Admin]: 'bg-red-100 text-red-800',
      [UserType.Direction]: 'bg-purple-100 text-purple-800',
      [UserType.RespPeda]: 'bg-amber-100 text-amber-800',
      [UserType.Secretariat]: 'bg-cyan-100 text-cyan-800',
    };
    return colorMap[roleName] || 'bg-gray-100 text-gray-800';
  }

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }

  toggleSelectAll(users: UserModel[]) {
    if (users.length === 0) return;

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

  areAllSelected(users: UserModel[]): boolean {
    if (users.length === 0) return false;
    return users.every(user => this.selectedUserIds().has(user.id));
  }

}
