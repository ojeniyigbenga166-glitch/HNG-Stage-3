import { test, expect } from '@playwright/test';

test.describe('Habit Tracker app', () => {
  test('shows the splash screen and redirects unauthenticated users to /login', async ({ page }) => {
    await page.goto('/');
    const splash = page.getByTestId('splash-screen');
    await expect(splash).toBeVisible();
    await page.waitForURL('**/login');
    expect(page.url()).toContain('/login');
  });

  test('redirects authenticated users from / to /dashboard', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('habit-tracker-session', JSON.stringify({ userId: 'u1', email: 'e@e.com' }));
    });
    await page.goto('/');
    await page.waitForURL('**/dashboard');
    expect(page.url()).toContain('/dashboard');
  });

  test('prevents unauthenticated access to /dashboard', async ({ page }) => {
    await page.goto('/dashboard');
    await page.waitForURL('**/login');
    expect(page.url()).toContain('/login');
  });

  test('signs up a new user and lands on the dashboard', async ({ page }) => {
    await page.goto('/signup');
    await page.getByTestId('auth-signup-email').fill('new@example.com');
    await page.getByTestId('auth-signup-password').fill('pass123');
    await page.getByTestId('auth-signup-submit').click();
    await page.waitForURL('**/dashboard');
    expect(page.url()).toContain('/dashboard');
  });

  test('logs in an existing user and loads only that user\'s habits', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('habit-tracker-users', JSON.stringify([{ id: 'u2', email: 'test@e.com', password: 'p', createdAt: '' }]));
      localStorage.setItem('habit-tracker-habits', JSON.stringify([{ id: 'h1', userId: 'u2', name: 'My Habit', description: '', frequency: 'daily', createdAt: '', completions: [] }]));
    });
    await page.goto('/login');
    await page.getByTestId('auth-login-email').fill('test@e.com');
    await page.getByTestId('auth-login-password').fill('p');
    await page.getByTestId('auth-login-submit').click();
    await page.waitForURL('**/dashboard');
    await expect(page.getByTestId('habit-card-my-habit')).toBeVisible();
  });

  test('creates a habit from the dashboard', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('habit-tracker-session', JSON.stringify({ userId: 'u1', email: 'e@e.com' }));
    });
    await page.goto('/dashboard');
    await page.getByTestId('create-habit-button').click();
    await page.getByTestId('habit-name-input').fill('E2E Habit');
    await page.getByTestId('habit-save-button').click();
    await expect(page.getByTestId('habit-card-e2e-habit')).toBeVisible();
  });

  test('completes a habit for today and updates the streak', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('habit-tracker-session', JSON.stringify({ userId: 'u1', email: 'e@e.com' }));
      localStorage.setItem('habit-tracker-habits', JSON.stringify([{ id: 'h2', userId: 'u1', name: 'Streak Habit', description: '', frequency: 'daily', createdAt: '', completions: [] }]));
    });
    await page.goto('/dashboard');
    
    const streakEl = page.getByTestId('habit-streak-streak-habit');
    await expect(streakEl).toContainText('Streak: 0');
    
    await page.getByTestId('habit-complete-streak-habit').click();
    await expect(streakEl).toContainText('Streak: 1');
  });

  test('persists session and habits after page reload', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('habit-tracker-session', JSON.stringify({ userId: 'u1', email: 'e@e.com' }));
      localStorage.setItem('habit-tracker-habits', JSON.stringify([{ id: 'h3', userId: 'u1', name: 'Reload Habit', description: '', frequency: 'daily', createdAt: '', completions: [] }]));
    });
    await page.goto('/dashboard');
    await expect(page.getByTestId('habit-card-reload-habit')).toBeVisible();
    
    await page.reload();
    await expect(page.getByTestId('habit-card-reload-habit')).toBeVisible();
  });

  test('logs out and redirects to /login', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('habit-tracker-session', JSON.stringify({ userId: 'u1', email: 'e@e.com' }));
    });
    await page.goto('/dashboard');
    await page.getByTestId('auth-logout-button').click();
    await page.waitForURL('**/login');
    expect(page.url()).toContain('/login');
  });

  test('loads the cached app shell when offline after the app has been loaded once', async ({ page, context }) => {
    await page.goto('/');
    await page.waitForTimeout(1000);
    
    await context.setOffline(true);
    await page.reload();
    await expect(page.getByTestId('splash-screen')).toBeVisible();
  });
});
