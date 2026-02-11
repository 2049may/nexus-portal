import { Component, input } from '@angular/core';
import { StudentModel } from '../../../../models/student-model';
import { AnnotationModal } from '../annotation-modal/annotation-modal';

@Component({
  selector: 'app-student-card',
  imports: [AnnotationModal],
  templateUrl: './student-card.html',
  styleUrl: './student-card.css',
})
export class StudentCard {
  student = input<StudentModel>();
  name : string = '';
  class : string = '';
  isModalOpen = false;

  constructor() {
    if (this.student()){
      this.name = this.student()?.user.last_name + ' ' + this.student()?.user.first_name
      this.class = 'TODO'
    }

  }

  openAnnotations() {
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
  }
}
