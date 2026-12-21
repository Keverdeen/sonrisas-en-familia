const KEY = 'clinic-appointment-form-shown';

/** Remembers, for this browser tab only, that an appointment form was shown. No form content is read or stored. */
export function noteAppointmentFormShown() {
  try {
    sessionStorage.setItem(KEY, '1');
  } catch {
    console.info('This browser does not keep tab storage; a completed request will not be reported.');
  }
}

/** True once per shown form: the Thank You page only counts a request that followed a form in the same tab. */
export function takeAppointmentFormShown(): boolean {
  try {
    const shown = sessionStorage.getItem(KEY) === '1';
    if (shown) sessionStorage.removeItem(KEY);
    return shown;
  } catch {
    return false;
  }
}
