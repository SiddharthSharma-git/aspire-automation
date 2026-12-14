/**
 * Login scenario list — the source Alpha reads and updates.
 *
 * Status:
 * - done:      a test for this scenario passes against the live app
 * - blueprint: specified, not yet confirmed on the live app
 * - blocked:   attempted, but the app was down or the behaviour could not be confirmed
 *
 * LOGIN-008 is done because LOGIN-001 already asserts the redirect to /dashboard.
 */

export type ScenarioStatus = 'done' | 'blueprint' | 'blocked';

export interface LoginScenario {
  readonly id: string;
  readonly title: string;
  readonly tag: '@smoke' | '@regression';
  readonly status: ScenarioStatus;
  readonly precondition: string;
  readonly steps: readonly string[];
  readonly expected: string;
  /** What must be confirmed on the live app before this scenario can be finished. */
  readonly unknown?: string;
}

export const loginScenarios: readonly LoginScenario[] = [
  {
    id: 'LOGIN-001',
    title: 'Valid user can log in successfully',
    tag: '@smoke',
    status: 'done',
    precondition: 'User is on the login page and is not authenticated.',
    steps: ['Enter the valid username and password from env config.', 'Submit the login form.'],
    expected: 'The user lands on /dashboard.',
  },
  {
    id: 'LOGIN-002',
    title: 'Invalid username and password show an error',
    tag: '@regression',
    status: 'blueprint',
    precondition: 'User is on the login page.',
    steps: ['Enter an unknown email and a wrong password.', 'Submit the login form.'],
    expected: 'The user stays on /login and an error message is shown.',
    unknown: 'Error message text and its locator. Use the fake user no.such.user@example.invalid.',
  },
  {
    id: 'LOGIN-003',
    title: 'Valid username with a wrong password shows an error',
    tag: '@regression',
    status: 'blueprint',
    precondition: 'User is on the login page.',
    steps: ['Enter the real username with a wrong password.', 'Submit the login form.'],
    expected: 'The user stays on /login and an error message is shown.',
    unknown: 'Whether the message matches LOGIN-002. Repeated attempts may lock the shared account.',
  },
  {
    id: 'LOGIN-004',
    title: 'Blank username is rejected',
    tag: '@regression',
    status: 'blueprint',
    precondition: 'User is on the login page.',
    steps: ['Leave the username empty, enter a password, and submit.'],
    expected: 'The user stays on /login.',
    unknown: 'Whether validation is client-side or server-side, and the message text and locator.',
  },
  {
    id: 'LOGIN-005',
    title: 'Blank password is rejected',
    tag: '@regression',
    status: 'blueprint',
    precondition: 'User is on the login page.',
    steps: ['Enter the username, leave the password empty, and submit.'],
    expected: 'The user stays on /login.',
    unknown: 'Validation type, message text, and locator.',
  },
  {
    id: 'LOGIN-006',
    title: 'Both username and password blank are rejected',
    tag: '@regression',
    status: 'blueprint',
    precondition: 'User is on the login page.',
    steps: ['Submit the form with both fields empty.'],
    expected: 'The user stays on /login.',
    unknown: 'Whether one combined message or one message per field is shown.',
  },
  {
    id: 'LOGIN-007',
    title: 'Password is masked',
    tag: '@regression',
    status: 'blueprint',
    precondition: 'User is on the login page.',
    steps: ['Type a password into the password field.'],
    expected: 'The password field has type="password".',
    unknown: 'Whether a show/hide password toggle exists.',
  },
  {
    id: 'LOGIN-008',
    title: 'Successful login redirects to the expected landing page',
    tag: '@smoke',
    status: 'done',
    precondition: 'User is on the login page.',
    steps: ['Log in with valid credentials.'],
    expected: 'The browser URL is /dashboard. Covered by the LOGIN-001 assertion.',
  },
  {
    id: 'LOGIN-009',
    title: 'Forgot password is available from the login page',
    tag: '@regression',
    status: 'blueprint',
    precondition: 'User is on the login page.',
    steps: ['Look for a forgot-password entry point and follow it.'],
    expected: 'A password reset flow is reachable.',
    unknown: 'Whether a forgot-password link exists at all. Remove this scenario if it does not.',
  },
  {
    id: 'LOGIN-010',
    title: 'Account locks after repeated failed logins',
    tag: '@regression',
    status: 'blueprint',
    precondition: 'A dedicated throwaway user exists. Never the shared test account.',
    steps: ['Submit wrong passwords until the lockout threshold is reached.'],
    expected: 'The account is locked and the lockout message is shown.',
    unknown: 'Whether lockout exists, the threshold, the lock duration, and the message.',
  },
  {
    id: 'LOGIN-011',
    title: 'Session expires after the timeout period',
    tag: '@regression',
    status: 'blueprint',
    precondition: 'User is authenticated.',
    steps: ['Let the session expire, or expire the token directly.', 'Attempt an authenticated action.'],
    expected: 'The session ends and the user is sent back to login.',
    unknown: 'Timeout duration and what the user sees on expiry.',
  },
  {
    id: 'LOGIN-012',
    title: 'An already authenticated user opening the login page is handled',
    tag: '@regression',
    status: 'blueprint',
    precondition: 'User is authenticated and on /dashboard.',
    steps: ['Open the login page again.'],
    expected: 'The app handles the already-authenticated user consistently.',
    unknown: 'Whether the user is redirected to /dashboard or shown the login page.',
  },
  {
    id: 'LOGIN-013',
    title: 'An authenticated user can log out and return to the login page',
    tag: '@regression',
    status: 'done',
    precondition: 'User is authenticated and on /dashboard.',
    steps: ['Open the profile menu.', 'Click LOG OUT.'],
    expected: 'The user returns to /login and the welcome heading is visible.',
  },
];
