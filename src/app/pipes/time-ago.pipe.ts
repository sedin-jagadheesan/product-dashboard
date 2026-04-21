import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'timeAgo',
  standalone: true,
  pure: false
})
export class TimeAgoPipe implements PipeTransform {
  transform(date: Date): string {
    const diff = (new Date().getTime() - new Date(date).getTime()) / 1000;
    return Math.floor(diff / 60) + ' minutes ago';
  }
}