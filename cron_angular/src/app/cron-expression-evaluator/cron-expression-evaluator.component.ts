import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cron-expression-evaluator',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cron-expression-evaluator.component.html',
  styleUrls: ['./cron-expression-evaluator.component.css']
})
export class CronExpressionEvaluatorComponent {
  cronExpression: string = '';
  cronFields = { seconds: '*', minutes: '*', hours: '*', days: '*', month: '*', dayOfWeek: '*' };
  activeFields = { seconds: false, minutes: false, hours: false, days: false, month: false, dayOfWeek: false };

  onCronChange(value: string) {
    const valueArray = value.trim().split(/\s+/)
    if (valueArray.length === 6) {

      const regexPatterns = [
        /^(\*(\/\d+)?|([0-5]?\d)(-[0-5]?\d)?(\/\d+)?)(,(\*(\/\d+)?|([0-5]?\d)(-[0-5]?\d)?(\/\d+)?))*$/, // seconds 0–59
        /^(\*(\/\d+)?|([0-5]?\d)(-[0-5]?\d)?(\/\d+)?)(,(\*(\/\d+)?|([0-5]?\d)(-[0-5]?\d)?(\/\d+)?))*$/, // minutes 0–59
        /^(\*(\/\d+)?|([01]?\d|2[0-3])(-([01]?\d|2[0-3]))?(\/\d+)?)(,(\*(\/\d+)?|([01]?\d|2[0-3])(-([01]?\d|2[0-3]))?(\/\d+)?))*$/, // hours 0–23
        /^(\*(\/\d+)?|([1-9]|[12]\d|3[01])(-([1-9]|[12]\d|3[01]))?(\/\d+)?|\?|L|LW|(\d+W))(,(\*(\/\d+)?|([1-9]|[12]\d|3[01])(-([1-9]|[12]\d|3[01]))?(\/\d+)?|\?|L|LW|(\d+W)))*$/, // day of month
        /^(\*(\/\d+)?|(1[0-2]|0?[1-9]|JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC)(-(1[0-2]|0?[1-9]|JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC))?(\/\d+)?)(,(\*(\/\d+)?|(1[0-2]|0?[1-9]|JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC)(-(1[0-2]|0?[1-9]|JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC))?(\/\d+)?))*$/, // month
        /^(\*(\/\d+)?|([0-6]|SUN|MON|TUE|WED|THU|FRI|SAT)(-([0-6]|SUN|MON|TUE|WED|THU|FRI|SAT))?(\/\d+)?|\?|L|(\d+#\d))(,(\*(\/\d+)?|([0-6]|SUN|MON|TUE|WED|THU|FRI|SAT)(-([0-6]|SUN|MON|TUE|WED|THU|FRI|SAT))?(\/\d+)?|\?|L|(\d+#\d)))*$/ // day of week
      ];

      const isValidRange = function (value: string): boolean {
        if (/^(\d+)-(\d+)$/.test(value)) {
          const valArr = value.split('-')
          return +valArr[0] < +valArr[1];
        }
        return true;
      }

      if (valueArray.every((value, index) => regexPatterns[index].test(value) && isValidRange(value))) {
        valueArray.forEach((value, index) => {
          const key = Object.keys(this.cronFields)[index] as 'seconds' | 'minutes' | 'hours' | 'days' | 'month' | 'dayOfWeek';
          this.cronFields[key] = value + '(active)'
        })
      }
      else this.cronFields = { seconds: '*', minutes: '*', hours: '*', days: '*', month: '*', dayOfWeek: '*' };
    } else {
      this.cronFields = { seconds: '*', minutes: '*', hours: '*', days: '*', month: '*', dayOfWeek: '*' }
    }

    /*
    
    Create Cron Expression Parsing function that has the following functionalities.
    
    1. Renders cron expression input field
    
    2. Parses and displays individual cron fields accurately
    
    Example:
    Input: '0 15 12 1 JAN MON'
    Output:
    Seconds: 0 (active)
    Minutes: 15 (active)
    Hours: 12 (active)
    Days: 1 (active)
    Month: JAN (active)
    Day of Week: MON (active)
    
    3. Handles default values appropriately when * is used
    
    Example:
    Input: '* * * * * *'
    Output:
    Seconds: *
    Minutes: *
    Hours: *
    Days: *
    Month: *
    Day of Week: *
    
    4. Resets all fields gracefully when an invalid cron expression is detected (e.g., incorrect number of parts)
    
    Example:
    Input: '0 15 12 1 JAN'
    Output:
    Seconds: *
    Minutes: *
    Hours: *
    Days: *
    Month: *
    Day of Week: *
    
    5. Trims extra spaces and still parses the expression correctly
    
    Example:
    Input: '    0    15   12    1    JAN    MON   '
    Output:
    Seconds: 0 (active)
    Minutes: 15 (active)
    Hours: 12 (active)
    Days: 1 (active)
    Month: JAN (active)
    Day of Week: MON (active)
    
    NOTE: You are free to implement the task in any other way as well but shouldn't be hardcoded.
    
    */

  }
}
