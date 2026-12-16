import { map, type Observable } from 'rxjs';

/** The fewest characters Harbor takes for a password. */
export const SHORTEST_PASSWORD = 8;

/** What is wrong with an email as it is typed, and nothing once it is right. */
export function emailError(email: Observable<string>): Observable<string | undefined> {
  return email.pipe(map(typed => (/^\S+@\S+\.\S+$/.test(typed.trim()) ? undefined : 'Enter an email address, such as name@example.com.')));
}

/** What is wrong with a password being chosen, and nothing once it is long enough. */
export function newPasswordError(password: Observable<string>): Observable<string | undefined> {
  return password.pipe(map(typed => (typed.length >= SHORTEST_PASSWORD ? undefined : `Use at least ${SHORTEST_PASSWORD} characters.`)));
}

/** Says `message` while a field has nothing in it. */
export function emptyError(value: Observable<string>, message: string): Observable<string | undefined> {
  return value.pipe(map(typed => (typed.trim() === '' ? message : undefined)));
}
