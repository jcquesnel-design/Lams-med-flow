// Standalone replacement for the Base44 SDK, so the site runs as a static
// GitHub Pages site. Data (appointments, contact messages, accounts) is kept in
// the visitor's browser (localStorage): nothing is sent to a server.
// The method names mirror the Base44 SDK calls the app already makes.

const PREFIX = 'lams_';
const SESSION_KEY = `${PREFIX}session`;
const USERS_KEY = `${PREFIX}users`;
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

// Demo administrator, so the "Espace administration" (/messages) can be tried.
export const DEMO_ADMIN = { email: 'admin@lams.demo', password: 'demo1234' };

const read = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};
const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));
const newId = () =>
  (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`).replace(/-/g, '');

const httpError = (status, message) => Object.assign(new Error(message), { status });

async function hash(text) {
  const bytes = new TextEncoder().encode(`lams:${text}`);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

async function getUsers() {
  const users = read(USERS_KEY, []);
  if (!users.some((u) => u.email === DEMO_ADMIN.email)) {
    users.push({
      id: 'demo-admin',
      email: DEMO_ADMIN.email,
      full_name: 'Administration LAMS (démo)',
      role: 'admin',
      password: await hash(DEMO_ADMIN.password),
    });
    write(USERS_KEY, users);
  }
  return users;
}

const publicUser = ({ password, ...user }) => user;

function currentUserId() {
  return read(SESSION_KEY, null)?.userId ?? null;
}

// ---------------------------------------------------------------- entities

function sortItems(items, sort) {
  if (!sort) return items;
  const desc = sort.startsWith('-');
  const field = desc ? sort.slice(1) : sort;
  return [...items].sort((a, b) => {
    const x = a[field] ?? '';
    const y = b[field] ?? '';
    if (x < y) return desc ? 1 : -1;
    if (x > y) return desc ? -1 : 1;
    return 0;
  });
}

function matches(item, query = {}) {
  return Object.entries(query).every(([key, cond]) => {
    const value = item[key];
    if (cond && typeof cond === 'object') {
      if ('$gte' in cond && !(value >= cond.$gte)) return false;
      if ('$lte' in cond && !(value <= cond.$lte)) return false;
      if ('$in' in cond && !cond.$in.includes(value)) return false;
      return true;
    }
    return value === cond;
  });
}

function entity(name, defaults = {}) {
  const key = `${PREFIX}entity_${name}`;
  const all = () => read(key, []);
  const save = (items) => write(key, items);
  const page = (items, { sort, limit } = {}) => {
    const sorted = sortItems(items, sort);
    return { items: limit ? sorted.slice(0, limit) : sorted };
  };

  return {
    async list(options = {}) {
      return page(all(), options);
    },
    async filter(query = {}, options = {}) {
      return page(all().filter((item) => matches(item, query)), options);
    },
    async get(id) {
      const item = all().find((i) => i.id === id);
      if (!item) throw httpError(404, 'Not found');
      return item;
    },
    async create(data) {
      const now = new Date().toISOString();
      const item = {
        ...defaults,
        ...data,
        id: newId(),
        created_date: now,
        updated_date: now,
        created_by_id: currentUserId(),
      };
      save([...all(), item]);
      return item;
    },
    async update(id, data) {
      let updated = null;
      save(
        all().map((item) => {
          if (item.id !== id) return item;
          updated = { ...item, ...data, updated_date: new Date().toISOString() };
          return updated;
        })
      );
      if (!updated) throw httpError(404, 'Not found');
      return updated;
    },
    async delete(id) {
      save(all().filter((item) => item.id !== id));
      return { id };
    },
  };
}

const entities = {
  Appointment: entity('Appointment', { patient_type: 'nouveau', reason: 'prise-de-sang', status: 'confirme' }),
  ContactMessage: entity('ContactMessage', { profile: 'patient', status: 'nouveau' }),
};

// ---------------------------------------------------------------- functions

const functions = {
  async invoke(name, payload = {}) {
    if (name === 'appointmentSlots') {
      const { items } = await entities.Appointment.filter({
        date: { $gte: payload.start, $lte: payload.end },
        status: 'confirme',
      });
      return { data: { taken: items.map((item) => `${item.date}|${item.time}`) } };
    }
    // appointmentCalendar (Google Agenda sync) has no equivalent in the static site.
    return { data: { ok: true, skipped: true } };
  },
};

// ---------------------------------------------------------------- auth

const goTo = (path) => {
  window.location.href = `${BASE}${path}`;
};

const auth = {
  async me() {
    const id = currentUserId();
    const user = id && (await getUsers()).find((u) => u.id === id);
    if (!user) throw httpError(401, 'Authentication required');
    return publicUser(user);
  },
  async isAuthenticated() {
    return Boolean(currentUserId());
  },
  async loginViaEmailPassword(email, password) {
    const users = await getUsers();
    const user = users.find((u) => u.email === email.trim().toLowerCase());
    if (!user || user.password !== (await hash(password))) {
      throw httpError(401, 'E-mail ou mot de passe incorrect');
    }
    write(SESSION_KEY, { userId: user.id });
    return { access_token: user.id, user: publicUser(user) };
  },
  async register({ email, password }) {
    const users = await getUsers();
    const normalized = email.trim().toLowerCase();
    if (users.some((u) => u.email === normalized)) throw httpError(409, 'Un compte existe déjà avec cet e-mail');
    const user = { id: newId(), email: normalized, full_name: '', role: 'user', password: await hash(password) };
    write(USERS_KEY, [...users, user]);
    write(SESSION_KEY, { userId: user.id });
    return { access_token: user.id };
  },
  async verifyOtp() {
    return { access_token: currentUserId() };
  },
  async resendOtp() {},
  setToken() {},
  async loginWithProvider() {
    throw new Error('La connexion Google n’est pas disponible dans cette version du site.');
  },
  async resetPasswordRequest() {},
  async resetPassword() {
    throw new Error('La réinitialisation du mot de passe n’est pas disponible dans cette version du site.');
  },
  logout(redirectUrl) {
    localStorage.removeItem(SESSION_KEY);
    if (redirectUrl) goTo('/');
  },
  redirectToLogin(fromUrl) {
    let returnTo = '/';
    try {
      const url = new URL(fromUrl || window.location.href);
      returnTo = (url.pathname.startsWith(BASE) ? url.pathname.slice(BASE.length) : url.pathname) || '/';
    } catch {
      // keep "/"
    }
    goTo(`/login${returnTo !== '/' ? `?returnTo=${encodeURIComponent(returnTo)}` : ''}`);
  },
};

export const base44 = {
  entities,
  functions,
  auth,
  app: {
    async getPublicSettings() {
      return { id: 'lams-static', public_settings: {} };
    },
  },
};

export const getSessionToken = currentUserId;
// Full-page navigation inside the site, honouring the GitHub Pages sub-path.
export const sitePath = (path) => `${BASE}${path.startsWith('/') ? path : `/${path}`}`;
