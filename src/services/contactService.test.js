import {
  validateContactForm,
  checkSpamAndDuplicates,
  sendContactMessage,
} from './contactService';

describe('contactService', () => {
  beforeEach(() => {
    sessionStorage.clear();
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  test('validates required contact fields accurately', () => {
    const errors = validateContactForm({
      fullName: 'A',
      email: 'bad-email',
      subject: 'Hi',
      message: 'Too short',
    });

    expect(errors.fullName).toBeDefined();
    expect(errors.email).toBeDefined();
    expect(errors.subject).toBeDefined();
    expect(errors.message).toBeDefined();

    const ok = validateContactForm({
      fullName: 'Farhat Client',
      email: 'client@example.com',
      subject: 'AI Agent Integration',
      message: 'We would like to discuss building an Agentic AI workflow.',
    });
    expect(Object.keys(ok)).toHaveLength(0);
  });

  test('blocks rapid duplicate submissions', async () => {
    const payload = {
      fullName: 'Test User',
      email: 'user@example.com',
      subject: 'Project Inquiry',
      message: 'Testing real successful response handling.',
    };

    global.fetch.mockResolvedValue({
      ok: true,
      status: 200,
      headers: { get: () => 'application/json' },
      json: async () => ({
        success: true,
        message: 'Delivered to Gmail',
      }),
    });

    const res = await sendContactMessage(payload);
    expect(res.provider).toBe('gmail-smtp');
    expect(checkSpamAndDuplicates(payload)).toMatch(/wait/i);
  });

  test('never fakes success when backend returns 503 failure', async () => {
    global.fetch.mockResolvedValue({
      ok: false,
      status: 503,
      headers: { get: () => 'application/json' },
      json: async () => ({
        success: false,
        error: 'Email service is not configured on the server yet.',
      }),
    });

    await expect(
      sendContactMessage({
        fullName: 'Test User',
        email: 'user@example.com',
        subject: 'Project Inquiry',
        message: 'Testing honest failure reporting from backend.',
      })
    ).rejects.toThrow(/not configured/i);
  });
});
