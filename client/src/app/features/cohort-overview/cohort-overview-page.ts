import { Component, OnInit, inject, signal } from '@angular/core';
import { AuthService } from '../../core/auth-service';
import { TeacherService } from '../../core/services/teacher-service';
import { SurveyService } from '../../core/services/survey-service';
import { StudentModel } from '../../models/student-model';
import { TeacherGroupSearchModel } from '../teacher-my-students/dto/group-search-model';
import { GroupSearchModel } from '../resp-peda-survey/dto/group-search-model';
import { UserType } from '@server/db/generated/enums';
import { StudentCard } from '../teacher-my-students/components/student-card/student-card';

@Component({
  selector: 'app-cohort-overview-page',
  imports: [StudentCard],
  templateUrl: './cohort-overview-page.html',
})
export class CohortOverviewPage implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly teacherService = inject(TeacherService);
  private readonly surveyService = inject(SurveyService);

  isTeacher = false;

  // Teacher branch
  teacherSearchResults = signal<TeacherGroupSearchModel[]>([]);
  teacherSelectedStudents = signal<StudentModel[]>([]);
  teacherSelectedGroup = signal<TeacherGroupSearchModel | null>(null);

  // Non-teacher branch
  groupSearchResults = signal<GroupSearchModel[]>([]);
  selectedGroups = signal<GroupSearchModel[]>([]);
  selectedStudents = signal<StudentModel[]>([]);

  ngOnInit() {
    const user = this.authService.getCurrentUser();
    this.isTeacher = user?.type === UserType.Teacher;
  }

  // Teacher methods
  onTeacherSearch(query: string) {
    if (!query || query.length < 2) {
      this.teacherSearchResults.set([]);
      return;
    }
    this.teacherService.SearchTeacherGroups(query).subscribe(results => {
      const current = this.teacherSelectedGroup();
      if (current) {
        this.teacherSearchResults.set(results.filter(r => !(r.id === current.id && r.type === current.type)));
      } else {
        this.teacherSearchResults.set(results);
      }
    });
  }

  addTeacherGroup(group: TeacherGroupSearchModel) {
    this.teacherSelectedGroup.set(group);
    if (group.students?.length) {
      const merged = [...this.teacherSelectedStudents(), ...group.students]
        .filter((s, i, self) => i === self.findIndex(x => x.id === s.id));
      this.teacherSelectedStudents.set(merged);
    }
    this.teacherSearchResults.set([]);
  }

  // Non-teacher methods
  onGroupSearch(query: string) {
    if (!query || query.length < 2) {
      this.groupSearchResults.set([]);
      return;
    }
    this.surveyService.SearchSurveyGroups(query).subscribe(results => {
      this.groupSearchResults.set(
        results.filter(r => !this.selectedGroups().some(g => g.id === r.id && g.type === r.type))
      );
    });
  }

  addGroup(group: GroupSearchModel) {
    if (!this.selectedGroups().some(g => g.id === group.id && g.type === group.type)) {
      this.selectedGroups.update(list => [...list, group]);
    }
    if (group.students?.length) {
      const merged = [...this.selectedStudents(), ...group.students]
        .filter((s, i, self) => i === self.findIndex(x => x.id === s.id));
      this.selectedStudents.set(merged);
    }
    this.groupSearchResults.set([]);
  }

  removeGroup(group: GroupSearchModel) {
    this.selectedGroups.update(list => list.filter(g => !(g.id === group.id && g.type === group.type)));
    if (group.students?.length) {
      this.selectedStudents.update(students =>
        students.filter(s => !group.students!.some(gs => gs.id === s.id))
      );
    }
  }
}
