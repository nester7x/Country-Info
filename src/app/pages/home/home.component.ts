import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { Country } from '../../shared/interfaces/country.interface';
import { debounceTime, distinctUntilChanged, forkJoin, map, startWith } from 'rxjs';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CountryService } from '../../coomon/services/country.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { routes } from '../../coomon/constants/routes';
import { HolidayService } from '../../coomon/services/holiday.service';
import { Holiday } from '../../shared/interfaces/holiday.interface';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, DatePipe],
  templateUrl: './home.component.html',
})
export class HomeComponent implements OnInit {
  private _countryService = inject(CountryService);
  private _holidayService = inject(HolidayService);
  private _destroyRef = inject(DestroyRef);

  searchControl = new FormControl('');
  allCountries: Country[] = [];
  countries: Country[] = [];
  randomCountries: { country: Country; nextHoliday: Holiday }[] = [];

  routes = routes;

  ngOnInit(): void {
    this.getCountries();
    this.subscribeToSearch();
  }

  private getCountries(): void {
    this._countryService
      .getAllCountries()
      .pipe(takeUntilDestroyed(this._destroyRef))
      .subscribe(res => {
        this.allCountries = res;
        this.countries = res;
        this.loadRandomCountriesWithHolidays();
      });
  }

  private subscribeToSearch(): void {
    this.searchControl.valueChanges
      .pipe(takeUntilDestroyed(this._destroyRef), debounceTime(250), distinctUntilChanged(), startWith(''))
      .subscribe(searchTerm => {
        const term = (searchTerm || '').toLowerCase();
        this.countries = this.allCountries.filter(country => country.name.toLowerCase().includes(term));
      });
  }

  private getRandomCountries(count = 3): Country[] {
    const shuffled = [...this.allCountries].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
  }

  private loadRandomCountriesWithHolidays(): void {
    const random = this.getRandomCountries(3);
    const today = new Date();

    const requests = random.map(country =>
      this._holidayService.getNextHoliday(country.countryCode).pipe(
        map(holidays => {
          const nextHoliday =
            holidays
              .map(h => ({ ...h, dateObj: new Date(h.date) }))
              .filter(h => h.dateObj >= today)
              .sort((a, b) => a.dateObj.getTime() - b.dateObj.getTime())[0] || null;

          return { country, nextHoliday };
        })
      )
    );

    forkJoin(requests).subscribe(res => {
      this.randomCountries = res;
    });
  }
}
