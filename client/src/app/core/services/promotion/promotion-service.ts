import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { PromotionModel } from '../../../models/promotion-model';

@Injectable({
  providedIn: 'root',
})
export class PromotionService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  getPromotions(): Observable<PromotionModel[]> {
    return this.http.get<PromotionModel[]>(
      `${this.apiUrl}/promotions`
    );
  }

}
