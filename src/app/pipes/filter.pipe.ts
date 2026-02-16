import { Pipe, PipeTransform } from '@angular/core';
import { Icricket } from '../data.ts/cricket';

@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {

  transform(value: Icricket[], searchVal: string): Icricket[] {
    if (!value) {
      return []
    }
    if (!searchVal) {
      return value
    }
    return value.filter(p => p.name.toLowerCase().includes(searchVal.toLowerCase()) || p.country.toLowerCase().includes(searchVal.toLowerCase()))
  }

}
