import { Component, inject, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Holiday } from '../../shared/interfaces/holiday.interface';
import { ActivatedRoute } from '@angular/router';
import { HolidayService } from '../../coomon/services/holiday.service';
import { take } from 'rxjs';

@Component({
  selector: 'app-country',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './country.component.html',
})
export class CountryComponent implements OnInit {
  private _activatedRoute = inject(ActivatedRoute);
  private _holidayService = inject(HolidayService);

  countryCode: string = this._activatedRoute.snapshot.params['countryCode'] || '';
  selectedYear: number = new Date().getFullYear();
  years: number[] = Array.from({ length: 11 }, (_, i) => 2020 + i);

  currentYearHolidays: Holiday[] = [];

  ngOnInit(): void {
    this.getHolidaysByYear(this.selectedYear);
  }

  getHolidaysByYear(year: number): void {
    this.selectedYear = year;
    this._holidayService
      .getHolidayByYear(this.countryCode, year)
      .pipe(take(1))
      .subscribe(holidays => {
        this.currentYearHolidays = holidays;
      });
  }
}
