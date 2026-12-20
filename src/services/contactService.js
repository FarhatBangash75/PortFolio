import emailjs from '@emailjs/browser';

const STORAGE_KEY_LAST_SENT = 'portfolio_contact_last_sent';
const STORAGE_KEY_SENT_HASHES = 'portfolio_contact_sent_hashes';
const COOLDOWN_MS = 30 * 1000; // 30 seconds between submissions
const DUPLICATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes

export function validateContactForm(values) {
  const errors = {};
  const fullName = (values.fullName || '').trim();
  const email = (values.email || '').trim();
  const subject = (values.subject || '').trim();
  const message = (values.message || '').trim();

  if (!fullName) {
    errors.fullName = 'Full name is required.';
  } else if (fullName.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  } else if (fullName.length > 100) {
    errors.fullName = 'Full name must be under 100 characters.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!emailRegex.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!subject) {
    errors.subject = 'Subject is required.';
  } else if (subject.length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  } else if (subject.length > 150) {
    errors.subject = 'Subject must be under 150 characters.';
  }

  if (!message) {
    errors.message = 'Message cannot be empty.';
  } else if (message.length < 10) {
    errors.message = 'Please provide at least 10 characters in your message.';
  } else if (message.length > 4000) {
    errors.message = 'Message must be under 4000 characters.';
  }

  return errors;
}

function getSubmissionSignature(payload) {
  return `${payload.email.trim().toLowerCase()}|${payload.subject.trim().toLowerCase()}|${payload.message.trim()}`;
}

export function checkSpamAndDuplicates(payload) {
  try {
    const now = Date.now();
    const lastSent = Number(sessionStorage.getItem(STORAGE_KEY_LAST_SENT) || '0');
    if (lastSent && now - lastSent < COOLDOWN_MS) {
      const waitSeconds = Math.ceil((COOLDOWN_MS - (now - lastSent)) / 1000);
      return `Please wait ${waitSeconds}s before sending another message.`;
    }

    const rawHashes = sessionStorage.getItem(STORAGE_KEY_SENT_HASHES);
    const hashes = rawHashes ? JSON.parse(rawHashes) : {};
    const signature = getSubmissionSignature(payload);
    if (hashes[signature] && now - hashes[signature] < DUPLICATE_WINDOW_MS) {
      return 'You have already submitted this exact message. Please wait before resending.';
    }
  } catch {
    // Ignore sessionStorage restrictions in private browsing modes
  }

  return null;
}

function recordSuccessfulSubmission(payload) {
  try {
    const now = Date.now();
    sessionStorage.setItem(STORAGE_KEY_LAST_SENT, String(now));
    const rawHashes = sessionStorage.getItem(STORAGE_KEY_SENT_HASHES);
    const hashes = rawHashes ? JSON.parse(rawHashes) : {};
    const cleaned = {};
    Object.keys(hashes).forEach((key) => {
      if (now - hashes[key] < DUPLICATE_WINDOW_MS) {
        cleaned[key] = hashes[key];
      }
    });
    cleaned[getSubmissionSignature(payload)] = now;
    sessionStorage.setItem(STORAGE_KEY_SENT_HASHES, JSON.stringify(cleaned));
  } catch {
    // Ignore storage errors
  }
}

function getEmailJsConfig() {
  const serviceId = process.env.REACT_APP_EMAILJS_SERVICE_ID || '';
  const templateId = process.env.REACT_APP_EMAILJS_TEMPLATE_ID || '';
  const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY || '';
  if (serviceId && templateId && publicKey) {
    return { serviceId, templateId, publicKey };
  }
  return null;
}

/**
 * Sends a contact inquiry via the secure Express + Nodemailer Gmail API first,
 * or via configured EmailJS env vars when deployed as a static site without a backend.
 * Never fakes success if delivery fails or is unconfigured.
 */
export async function sendContactMessage(payload) {
  const cleanPayload = {
    fullName: payload.fullName.trim(),
    email: payload.email.trim(),
    subject: payload.subject.trim(),
    message: payload.message.trim(),
  };

  const apiEndpoint = process.env.REACT_APP_CONTACT_API_URL || '/api/contact';
  let backendAttempted = false;
  let backendError = null;

  try {
    backendAttempted = true;
    const response = await fetch(apiEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(cleanPayload),
    });

    const contentType = response.headers.get('content-type') || '';
    const isJson = contentType.includes('application/json');
    const data = isJson ? await response.json() : null;

    if (response.ok && data && data.success) {
      recordSuccessfulSubmission(cleanPayload);
      return {
        provider: 'gmail-smtp',
        message: data.message || 'Your message has been delivered directly to Farhat Irshad’s Gmail.',
      };
    }

    // If the backend returned a structured 4xx/5xx JSON error, surface it unless EmailJS fallback is configured for missing backend (404/502/503/504)
    if (data && data.error) {
      backendError = data.error;
      if (response.status >= 400 && response.status < 500 && response.status !== 404) {
        throw new Error(data.error);
      }
    } else if (response.status !== 404) {
      backendError = `Contact server responded with status ${response.status}.`;
    }
  } catch (err) {
    if (err instanceof Error && backendError === err.message) {
      throw err;
    }
    backendError =
      backendError ||
      'Contact API server is unreachable. Start the backend server or configure EmailJS environment variables.';
  }

  // Optional static-host fallback via EmailJS (only if environment variables are explicitly configured)
  const emailJsConfig = getEmailJsConfig();
  if (emailJsConfig) {
    const result = await emailjs.send(
      emailJsConfig.serviceId,
      emailJsConfig.templateId,
      {
        from_name: cleanPayload.fullName,
        from_email: cleanPayload.email,
        reply_to: cleanPayload.email,
        subject: cleanPayload.subject,
        message: cleanPayload.message,
        to_email: 'farhatirshat4347855@gmail.com',
      },
      { publicKey: emailJsConfig.publicKey }
    );

    if (result && result.status === 200) {
      recordSuccessfulSubmission(cleanPayload);
      return {
        provider: 'emailjs',
        message: 'Your message has been delivered to Farhat Irshad’s Gmail.',
      };
    }
    throw new Error('Email delivery service did not confirm delivery. Please try again.');
  }

  if (backendAttempted && backendError) {
    throw new Error(backendError);
  }

  throw new Error(
    'Email delivery service is not active right now. Please reach out directly via Gmail or WhatsApp.'
  );
}
