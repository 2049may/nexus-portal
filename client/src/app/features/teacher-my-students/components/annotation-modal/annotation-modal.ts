import { Component, EventEmitter, input, output } from '@angular/core';
import { StudentModel } from '../../../../models/student-model';

@Component({
  selector: 'app-annotation-modal',
  imports: [],
  templateUrl: './annotation-modal.html',
  styleUrl: './annotation-modal.css',
})
export class AnnotationModal {
  isOpen = input<boolean>(false);
  student = input<StudentModel>();
  close = output<void>();

}
