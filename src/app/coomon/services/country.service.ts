import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Country } from '../../shared/interfaces/country.interface';

@Injectable({
  providedIn: 'root',
})
export class CountryService {
  private _http = inject(HttpClient);

  private base = environment.apiBase;

  getAllCountries(): Observable<Country[]> {
    return this._http.get<Country[]>(`${this.base}/AvailableCountries`);
  }
}
