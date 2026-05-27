import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';
import { AuthService } from '../../../core/auth-service';
import { UserService } from '../../../core/services/user/user-service';
import { UserModel } from '../../../models/user-model';
import { UserType } from '@server/db/generated/enums';
import { DashboardInfoCard } from '../student-dashboard/components/dashboard-info-card/dashboard-info-card';

@Component({
  selector: 'app-admin-dashboard',
  imports: [LucideAngularModule, RouterLink, DashboardInfoCard],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
})
export class AdminDashboard implements OnInit {
  private readonly userService = inject(UserService);
  private readonly authService = inject(AuthService);

  readonly currentUser = this.authService.getCurrentUser();
  private readonly allUsers = signal<UserModel[]>([]);
  readonly totalCount = signal<number>(0);

  readonly statCards = computed(() => {
    const users = this.allUsers();
    const count = (type: UserType) => users.filter(u => u.roles?.some(r => r.name === type)).length;
    return [
      { title: 'Total utilisateurs', value: this.totalCount(), icon: 'users', color: 'blue', link: '/admin-users' },
      { title: 'Étudiants', value: count(UserType.Student), icon: 'graduation-cap', color: 'green', link: undefined },
      { title: 'Enseignants', value: count(UserType.Teacher), icon: 'book-open', color: 'orange', link: undefined },
      { title: 'Resp. pédagogiques', value: count(UserType.RespPeda), icon: 'clipboard-list', color: 'purple', link: undefined },
      { title: 'Secrétariat', value: count(UserType.Secretariat), icon: 'briefcase', color: 'yellow', link: undefined },
      { title: 'Direction', value: count(UserType.Direction), icon: 'building-2', color: 'red', link: undefined },
      { title: 'Administrateurs', value: count(UserType.Admin), icon: 'shield', color: 'grey', link: undefined },
      { title: 'Sans rôle', value: users.filter(u => !u.roles || u.roles.length === 0).length, icon: 'user-x', color: 'red', link: '/admin-users' },
    ];
  });

  readonly quickActions = [
    { title: 'Vue des cohortes', description: 'Consulter les promotions et groupes d\'étudiants.', icon: 'users', route: '/cohort-overview' },
    { title: 'Import / Export', description: 'Importer ou exporter des données depuis l\'application.', icon: 'arrow-left-right', route: '/import-export' },
    { title: 'Gestion des utilisateurs', description: 'Importer, supprimer ou assigner des rôles aux utilisateurs.', icon: 'shield', route: '/admin-users' },
  ];

  ngOnInit(): void {
    this.userService.getAllUsers().subscribe(response => {
      this.allUsers.set(response.users ?? []);
      this.totalCount.set(response.usersCount ?? response.users?.length ?? 0);
    });
  }
}
