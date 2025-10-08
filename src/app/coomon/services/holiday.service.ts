import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Holiday } from '../../shared/interfaces/holiday.interface';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class HolidayService {
  private _http = inject(HttpClient);

  private base = environment.apiBase;

  getNextHoliday(countryCode: string | null): Observable<Holiday[]> {
    return this._http.get<Holiday[]>(`${this.base}/NextPublicHolidays/${countryCode}`);
  }

  getHolidayByYear(countryCode: string | null, year: number): Observable<Holiday[]> {
    return this._http.get<Holiday[]>(`${this.base}/PublicHolidays/${year}/${countryCode}`);
  }
}
