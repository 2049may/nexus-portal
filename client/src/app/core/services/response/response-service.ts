import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SurveyQuestionResponseModel } from '../../../models/survey-question-response-model';
import { SurveyQuestionResponseDto } from '../../../features/student-survey/components/survey-questions/dto/survey-questions-dto';

@Injectable({
  providedIn: 'root'
})

export class ResponseService {


  constructor(private http: HttpClient) { }

  GetResponsesByQuestionIdAndStudentId(idQuestion: number | null, idStudent: number | null): Observable<SurveyQuestionResponseModel[]> {
    return this.http.get<SurveyQuestionResponseModel[]>(
      'http://localhost:3000/api/survey/question/' + idQuestion + '/responses/student/' + idStudent
    );
  }

  AddResponse(response: SurveyQuestionResponseModel): Observable<SurveyQuestionResponseModel> {
    const body = {
      response: {
        question_id: response.questionId,
        option_id: response.optionId,
        content: response.content,
        student_id: response.studentId
      }
    };

    return this.http.post<SurveyQuestionResponseModel>(
      'http://localhost:3000/api/survey/quesion/response',
      body
    );
  }

  UpsertResponse(response: SurveyQuestionResponseModel): Observable<SurveyQuestionResponseModel> {
    const body = {
      response: {
        question_id: response.questionId,
        option_id: response.optionId,
        content: response.content,
        student_id: response.studentId
      }
    };

    return this.http.post<SurveyQuestionResponseModel>(
      'http://localhost:3000/api/survey/question/response/upsert',
      body
    );
  }

  SaveResponse(payload: SurveyQuestionResponseDto) {
    return this.http.post('http://localhost:3000/api/survey/question/response', payload);
  }



}

