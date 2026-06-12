import dayjs from 'https://cdn.jsdelivr.net/npm/dayjs@1/+esm';

export function formatDate(dayJS, days = 0) {
  // doc: dayJS: dayjs object
  // doc: returns a string with date = (dayJS object + days) formatted in [dddd, MMMM D] format
  // console.log('formatDate() called');
  return dayJS.add(days,'day').format('dddd, MMMM D');
}

export function formatDateFromString(date) {
  return formatDate(dayjs(date));
}

export function getDayJSObj(dateString) {
  return dayjs(dateString);
}