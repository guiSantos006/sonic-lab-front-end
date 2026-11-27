/**
 * Authentication Service
 * Strictly conforms to OpenAPI 3.1.0 specification
 * Server: http://localhost:8080
 *
 * Endpoints:
 * - POST /auth/register (RegisterUserRequest -> RegisterUserResponse)
 * - POST /auth/login (LoginRequest -> LoginResponse)
 * - POST /auth/forgot-password (ForgotPasswordRequest -> string)
 * - POST /auth/reset-password (ResetPasswordRequest -> string)
 * - GET /teste -> string
 * - GET /teste/users -> UserResponse[]
 */

export interface RegisterUserRequest {
  name: string;
  email: string;
  password: string;
}

export interface RegisterUserResponse {
  name: string;
  email: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  name?: string;
  email?: string;
  role?: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token: string;
  newPassword: string;
}

export interface UserResponse {
  id: string; // format: uuid
  name: string;
  email: string;
  role: 'ADMIN' | 'USER';
}

export const PASSWORD_REGEX = /^(?=.*[A-Za-z])(?=.*\d).+$/;
export const PASSWORD_MIN_LENGTH = 8;

export function validatePassword(password: string): { valid: boolean; message?: string } {
  if (password.length < PASSWORD_MIN_LENGTH) {
    return {
      valid: false,
      message: `A senha deve ter no mínimo ${PASSWORD_MIN_LENGTH} caracteres.`,
    };
  }
  if (!PASSWORD_REGEX.test(password)) {
    return {
      valid: false,
      message: 'A senha deve conter pelo menos uma letra e um número.',
    };
  }
  return { valid: true };
}

export const TOKEN_STORAGE_KEY = 'sonic_lab_token';
export const DEFAULT_BACKEND_PORT = '8080';
export const DEFAULT_BACKEND_URL = `http://localhost:${DEFAULT_BACKEND_PORT}`;
export const DEFAULT_PRODUCTION_BACKEND_URL = 'https://sonic-lab-back-end.onrender.com';

function isRunningLocally(): boolean {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname;
  return host === 'localhost' || host === '127.0.0.1';
}

function isLocalhostUrl(url: string): boolean {
  return /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i.test(url.trim());
}

function getEnvBackendUrl(): string | null {
  if (typeof import.meta === 'undefined') return null;
  const env = (import.meta as { env?: { VITE_API_URL?: string; VITE_BACKEND_URL?: string } }).env;
  const raw = env?.VITE_API_URL || env?.VITE_BACKEND_URL;
  if (raw && typeof raw === 'string' && raw.trim().startsWith('http')) {
    return raw.trim().replace(/\/+$/, '');
  }
  return null;
}

/**
 * Returns current active backend port (defaults to 8080 or localStorage override)
 */
export function getBackendPort(): string {
  try {
    const saved = localStorage.getItem('sonic_lab_backend_port');
    if (saved && /^\d+$/.test(saved.trim())) {
      return saved.trim();
    }
  } catch {
    // ignore
  }

  const envPort =
    typeof import.meta !== 'undefined' &&
    (import.meta as { env?: { VITE_BACKEND_PORT?: string } }).env?.VITE_BACKEND_PORT;
  if (envPort && /^\d+$/.test(envPort)) {
    return envPort;
  }

  return DEFAULT_BACKEND_PORT;
}

/**
 * Updates the backend port in localStorage
 */
export function setBackendPort(port: string | number): void {
  try {
    const clean = String(port).trim().replace(/[^\d]/g, '');
    if (clean) {
      localStorage.setItem('sonic_lab_backend_port', clean);
      localStorage.setItem('sonic_lab_backend_url', `http://localhost:${clean}`);
    }
  } catch {
    // ignore
  }
}

/**
 * Returns active backend base URL:
 * 1. VITE_API_URL or VITE_BACKEND_URL env var (always takes precedence)
 * 2. localStorage override (ignoring stale localhost overrides when deployed off-localhost)
 * 3. http://localhost:8080 when running locally, or DEFAULT_PRODUCTION_BACKEND_URL in production
 */
export function getBackendBaseUrl(): string {
  const envUrl = getEnvBackendUrl();
  if (envUrl) {
    return envUrl;
  }

  const localHost = isRunningLocally();

  try {
    const savedUrl = localStorage.getItem('sonic_lab_backend_url');
    if (savedUrl && savedUrl.startsWith('http')) {
      const cleanSaved = savedUrl.trim().replace(/\/+$/, '');
      if (localHost || !isLocalhostUrl(cleanSaved)) {
        return cleanSaved;
      }
    }
    if (localHost) {
      const savedPort = localStorage.getItem('sonic_lab_backend_port');
      if (savedPort && /^\d+$/.test(savedPort)) {
        return `http://localhost:${savedPort.trim()}`;
      }
    }
  } catch {
    // ignore
  }

  return localHost ? `http://localhost:${getBackendPort()}` : DEFAULT_PRODUCTION_BACKEND_URL;
}

/**
 * Sets explicit base URL
 */
export function setBackendBaseUrl(url: string): void {
  try {
    const clean = url.trim().replace(/\/+$/, '');
    if (clean) {
      localStorage.setItem('sonic_lab_backend_url', clean);
      const portMatch = clean.match(/:(\d+)$/);
      if (portMatch) {
        localStorage.setItem('sonic_lab_backend_port', portMatch[1]);
      }
    }
  } catch {
    // ignore
  }
}

/**
 * Decodes JWT token payload if valid JWT (format: header.payload.signature)
 */
export function parseJwtPayload(token: string): Record<string, unknown> | null {
  try {
    const cleanToken = token.replace(/^Bearer\s+/i, '').trim();
    const parts = cleanToken.split('.');
    if (parts.length === 3) {
      const base64Url = parts[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      return JSON.parse(jsonPayload);
    }
  } catch {
    // Not a valid JWT or parse error
  }
  return null;
}

/**
 * Extracts error details from response data (handles Spring Boot, Express, Django, etc.)
 */
function extractErrorMessage(data: unknown, status: number, statusText: string): string {
  if (status === 429) {
    if (typeof data === 'object' && data !== null && 'message' in data && typeof (data as Record<string, unknown>).message === 'string') {
      return (data as Record<string, unknown>).message as string;
    }
    return 'Limite de requisições excedido. Por favor, aguarde um minuto e tente novamente.';
  }

  if (status === 409) {
    return 'Este e-mail já está cadastrado no sistema.';
  }

  if (status === 401 || status === 403) {
    if (typeof data === 'object' && data !== null && 'message' in data && typeof (data as Record<string, unknown>).message === 'string') {
      const msg = (data as Record<string, unknown>).message as string;
      if (msg.trim()) return msg.trim();
    }
    return 'E-mail ou senha incorretos.';
  }

  if (!data) return `Erro do servidor (${status}: ${statusText || 'Falha na requisição'})`;

  if (typeof data === 'string' && data.trim()) {
    return data.trim();
  }

  if (typeof data === 'object' && data !== null) {
    const obj = data as Record<string, unknown>;

    // Spring Boot validation errors: errors array
    if (Array.isArray(obj.errors) && obj.errors.length > 0) {
      const messages = obj.errors
        .map((e: unknown) => {
          if (typeof e === 'object' && e !== null) {
            const errObj = e as Record<string, unknown>;
            return errObj.defaultMessage || errObj.message || '';
          }
          return typeof e === 'string' ? e : '';
        })
        .filter(Boolean);
      if (messages.length > 0) {
        return messages.join('; ');
      }
    }

    if (typeof obj.message === 'string' && obj.message.trim()) {
      return obj.message.trim();
    }
    if (typeof obj.error === 'string' && obj.error.trim()) {
      return obj.error.trim();
    }
    if (typeof obj.detail === 'string' && obj.detail.trim()) {
      return obj.detail.trim();
    }
  }

  return `Erro na requisição (${status}: ${statusText || 'Não autorizado / Dados inválidos'})`;
}

/**
 * Sends a POST request with JSON to the backend.
 * Tries direct backend URL (e.g. http://localhost:8080/auth/...) first,
 * with automatic fallback to relative /auth/... proxy if CORS or direct connection is blocked.
 */
async function postToBackend(
  subPath: '/auth/register' | '/auth/login' | '/auth/forgot-password' | '/auth/reset-password',
  bodyObj: unknown
): Promise<Response> {
  const baseUrl = getBackendBaseUrl();
  const directUrl = `${baseUrl}${subPath}`;
  const relativeUrl = subPath;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };

  const body = JSON.stringify(bodyObj);

  try {
    const response = await fetch(directUrl, {
      method: 'POST',
      headers,
      body,
    });
    return response;
  } catch {
    // Only attempt Vite dev server proxy fallback during local development
    const isDev =
      typeof import.meta !== 'undefined' &&
      Boolean((import.meta as { env?: { DEV?: boolean } }).env?.DEV);

    if (isDev) {
      try {
        const proxyResponse = await fetch(relativeUrl, {
          method: 'POST',
          headers,
          body,
        });
        return proxyResponse;
      } catch {
        // Fall through to error message
      }
    }

    throw new Error(
      `Não foi possível conectar ao back-end em ${directUrl}. Verifique se o servidor está online e se o CORS está liberado para esta origem.`
    );
  }
}

const KNOWN_NAMES_KEY = 'sonic_lab_known_names';

function rememberUserName(email: string, name: string): void {
  if (!email || !name || name.includes('@')) return;
  try {
    const raw = localStorage.getItem(KNOWN_NAMES_KEY);
    const map: Record<string, string> = raw ? JSON.parse(raw) : {};
    map[email.toLowerCase().trim()] = name.trim();
    localStorage.setItem(KNOWN_NAMES_KEY, JSON.stringify(map));
  } catch {
    // ignore
  }
}

function getRememberedUserName(email?: string): string | undefined {
  if (!email) return undefined;
  try {
    const raw = localStorage.getItem(KNOWN_NAMES_KEY);
    if (!raw) return undefined;
    const map: Record<string, string> = JSON.parse(raw);
    return map[email.toLowerCase().trim()];
  } catch {
    return undefined;
  }
}

/**
 * Validates whether a token looks like a real, non-mock, non-expired JWT.
 */
export function isRealValidJwt(token: string | null): boolean {
  if (!token || typeof token !== 'string') return false;
  const clean = token.replace(/^Bearer\s+/i, '').trim();
  const parts = clean.split('.');
  if (parts.length !== 3) return false;

  // Reject legacy simulated mock tokens generated offline
  try {
    const sigDecoded = atob(parts[2].replace(/-/g, '+').replace(/_/g, '/'));
    if (sigDecoded.includes('sonic_lab_signature_mock')) {
      return false;
    }
  } catch {
    // Signature may be raw binary base64url; ignore decode failure
  }

  const payload = parseJwtPayload(clean);
  if (!payload) return false;

  if (typeof payload.exp === 'number') {
    const nowSec = Math.floor(Date.now() / 1000);
    if (payload.exp <= nowSec) {
      return false;
    }
  }

  return true;
}

/**
 * Checks if current browser session has a valid real JWT token;
 * clears stale mock/expired sessions automatically.
 */
export function isValidAuthSession(): boolean {
  try {
    localStorage.removeItem('sonic_lab_mock_users');
    const token = localStorage.getItem(TOKEN_STORAGE_KEY);
    const savedAuth = localStorage.getItem('sonic_lab_auth');
    if (!token || savedAuth !== 'true' || !isRealValidJwt(token)) {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      localStorage.removeItem('sonic_lab_auth');
      localStorage.removeItem('sonic_lab_profile');
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function extractNameFromObject(obj: Record<string, unknown> | null | undefined): string | undefined {
  if (!obj) return undefined;
  const candidateKeys = ['name', 'username', 'userName', 'fullName', 'displayName', 'given_name', 'nome'];
  for (const key of candidateKeys) {
    const val = obj[key];
    if (typeof val === 'string' && val.trim() && !val.includes('@')) {
      return val.trim();
    }
  }
  if (typeof obj.sub === 'string' && obj.sub.trim() && !obj.sub.includes('@')) {
    return obj.sub.trim();
  }
  return undefined;
}

/**
 * Tries to resolve the authenticated user's real name and role from the backend
 * when the login JWT only contains email/sub.
 */
export async function resolveUserFromBackend(
  token: string,
  emailHint?: string
): Promise<{ name?: string; email?: string; role?: string }> {
  const jwtData = parseJwtPayload(token);
  const resolvedEmail =
    (typeof jwtData?.email === 'string' && jwtData.email) ||
    (typeof jwtData?.sub === 'string' && jwtData.sub.includes('@') ? jwtData.sub : undefined) ||
    emailHint;

  let resolvedName = extractNameFromObject(jwtData);
  let resolvedRole =
    (typeof jwtData?.role === 'string' && jwtData.role) ||
    (Array.isArray(jwtData?.roles) ? jwtData.roles.join(', ') : undefined);

  if (resolvedName) {
    return { name: resolvedName, email: resolvedEmail, role: resolvedRole };
  }

  const baseUrl = getBackendBaseUrl();
  const isDev =
    typeof import.meta !== 'undefined' &&
    Boolean((import.meta as { env?: { DEV?: boolean } }).env?.DEV);

  const authEndpoints = ['/auth/me', '/users/me'];
  for (const endpoint of authEndpoints) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 4000);
      const res = await fetch(`${baseUrl}${endpoint}`, {
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${token}`,
        },
        signal: controller.signal,
      }).catch(() => (isDev ? fetch(endpoint, { headers: { Accept: 'application/json', Authorization: `Bearer ${token}` } }) : null));
      clearTimeout(timeoutId);

      if (res && res.ok) {
        const me = await res.json();
        const nameFromMe = extractNameFromObject(me);
        if (nameFromMe) {
          resolvedName = nameFromMe;
          if (typeof me?.email === 'string') {
            rememberUserName(me.email, nameFromMe);
          } else if (resolvedEmail) {
            rememberUserName(resolvedEmail, nameFromMe);
          }
          return {
            name: resolvedName,
            email: (typeof me?.email === 'string' && me.email) || resolvedEmail,
            role: (typeof me?.role === 'string' && me.role) || resolvedRole,
          };
        }
      }
    } catch {
      // ignore and try next fallback
    }
  }

  // Fallback to /teste/users lookup by email if available on backend
  if (resolvedEmail) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 4000);
      const res = await fetch(`${baseUrl}/teste/users`, {
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${token}`,
        },
        signal: controller.signal,
      }).catch(() => (isDev ? fetch('/teste/users', { headers: { Accept: 'application/json', Authorization: `Bearer ${token}` } }) : null));
      clearTimeout(timeoutId);

      if (res && res.ok) {
        const users: UserResponse[] = await res.json();
        if (Array.isArray(users)) {
          const matched = users.find(
            (u) => typeof u?.email === 'string' && u.email.toLowerCase().trim() === resolvedEmail.toLowerCase().trim()
          );
          if (matched?.name && !matched.name.includes('@')) {
            resolvedName = matched.name.trim();
            rememberUserName(resolvedEmail, resolvedName);
            return {
              name: resolvedName,
              email: matched.email || resolvedEmail,
              role: matched.role || resolvedRole,
            };
          }
        }
      }
    } catch {
      // ignore
    }
  }

  const remembered = getRememberedUserName(resolvedEmail);
  return {
    name: resolvedName || remembered,
    email: resolvedEmail,
    role: resolvedRole,
  };
}

/**
 * POST /auth/register
 * Sends RegisterUserRequest { name, email, password }
 * Returns RegisterUserResponse { name, email }
 */
export async function apiRegister(payload: RegisterUserRequest): Promise<RegisterUserResponse> {
  const cleanName = payload.name.trim();
  const cleanEmail = payload.email.trim();
  const cleanPassword = payload.password;

  const passwordValidation = validatePassword(cleanPassword);
  if (!passwordValidation.valid) {
    throw new Error(passwordValidation.message || 'Senha inválida.');
  }

  // Exactly matches RegisterUserRequest schema: { name, email, password }
  const requestBody: RegisterUserRequest = {
    name: cleanName,
    email: cleanEmail,
    password: cleanPassword,
  };

  const response = await postToBackend('/auth/register', requestBody);
  const responseText = await response.text();

  let data: Record<string, unknown> = {};
  try {
    data = responseText ? JSON.parse(responseText) : {};
  } catch {
    data = { message: responseText };
  }

  if (!response.ok) {
    const errorMsg = extractErrorMessage(data, response.status, response.statusText);
    throw new Error(errorMsg);
  }

  const finalName = (typeof data.name === 'string' && data.name.trim()) || cleanName;
  const finalEmail = (typeof data.email === 'string' && data.email.trim()) || cleanEmail;
  rememberUserName(finalEmail, finalName);

  return {
    name: finalName,
    email: finalEmail,
  };
}

/**
 * POST /auth/login
 * Sends LoginRequest { email, password }
 * Returns LoginResponse { token, name?, email?, role? }
 */
export async function apiLogin(payload: LoginRequest): Promise<LoginResponse> {
  const cleanEmail = payload.email.trim();
  const cleanPassword = payload.password;

  const requestBody: LoginRequest = {
    email: cleanEmail,
    password: cleanPassword,
  };

  const response = await postToBackend('/auth/login', requestBody);
  const responseText = await response.text();

  let data: Record<string, unknown> = {};
  try {
    data = responseText ? JSON.parse(responseText) : {};
  } catch {
    data = { message: responseText };
  }

  if (!response.ok) {
    const errorMsg = extractErrorMessage(data, response.status, response.statusText);
    throw new Error(errorMsg);
  }

  const nestedData =
    typeof data.data === 'object' && data.data !== null
      ? (data.data as Record<string, unknown>)
      : undefined;
  const nestedUser =
    typeof data.user === 'object' && data.user !== null
      ? (data.user as Record<string, unknown>)
      : nestedData && typeof nestedData.user === 'object' && nestedData.user !== null
      ? (nestedData.user as Record<string, unknown>)
      : undefined;

  let token = (typeof data.token === 'string' && data.token) || '';
  if (!token && nestedData && typeof nestedData.token === 'string') {
    token = nestedData.token;
  }
  if (!token && typeof responseText === 'string' && responseText.trim().startsWith('eyJ')) {
    token = responseText.trim();
  }
  if (!token) {
    const possibleKey = Object.keys(data).find(
      (k) =>
        typeof data[k] === 'string' &&
        (k.toLowerCase().includes('token') || (data[k] as string).startsWith('eyJ'))
    );
    if (possibleKey) {
      token = data[possibleKey] as string;
    }
  }

  if (!token) {
    throw new Error('O servidor não retornou um token de autenticação válido.');
  }

  setAuthToken(token);

  let resolvedName =
    extractNameFromObject(data) ||
    extractNameFromObject(nestedUser) ||
    extractNameFromObject(nestedData);
  let resolvedEmail =
    (typeof data.email === 'string' && data.email) ||
    (nestedUser && typeof nestedUser.email === 'string' && nestedUser.email) ||
    cleanEmail;
  let resolvedRole =
    (typeof data.role === 'string' && data.role) ||
    (nestedUser && typeof nestedUser.role === 'string' && nestedUser.role) ||
    undefined;

  if (!resolvedName) {
    const backendResolved = await resolveUserFromBackend(token, resolvedEmail);
    resolvedName = backendResolved.name;
    resolvedEmail = backendResolved.email || resolvedEmail;
    resolvedRole = resolvedRole || backendResolved.role;
  } else {
    rememberUserName(resolvedEmail, resolvedName);
  }

  return {
    token,
    name: resolvedName,
    email: resolvedEmail,
    role: resolvedRole,
  };
}

/**
 * POST /auth/forgot-password
 * Sends ForgotPasswordRequest { email }
 * Returns string response
 */
export async function apiForgotPassword(payload: ForgotPasswordRequest): Promise<string> {
  const requestBody: ForgotPasswordRequest = {
    email: payload.email.trim(),
  };

  const response = await postToBackend('/auth/forgot-password', requestBody);
  const responseText = await response.text();

  if (!response.ok) {
    let data: unknown;
    try {
      data = responseText ? JSON.parse(responseText) : {};
    } catch {
      data = responseText;
    }
    throw new Error(extractErrorMessage(data, response.status, response.statusText));
  }

  return responseText || 'E-mail de recuperação enviado com sucesso.';
}

/**
 * POST /auth/reset-password
 * Sends ResetPasswordRequest { token, newPassword }
 * Returns string response
 */
export async function apiResetPassword(payload: ResetPasswordRequest): Promise<string> {
  const passwordValidation = validatePassword(payload.newPassword);
  if (!passwordValidation.valid) {
    throw new Error(passwordValidation.message || 'Nova senha inválida.');
  }

  const requestBody: ResetPasswordRequest = {
    token: payload.token.trim(),
    newPassword: payload.newPassword,
  };

  const response = await postToBackend('/auth/reset-password', requestBody);
  const responseText = await response.text();

  if (!response.ok) {
    let data: unknown;
    try {
      data = responseText ? JSON.parse(responseText) : {};
    } catch {
      data = responseText;
    }
    throw new Error(extractErrorMessage(data, response.status, response.statusText));
  }

  return responseText || 'Senha redefinida com sucesso.';
}

/**
 * GET /teste
 * Returns string
 */
export async function apiTest(): Promise<string> {
  const baseUrl = getBackendBaseUrl();
  const response = await fetch(`${baseUrl}/teste`);
  if (!response.ok) {
    throw new Error(`Erro na rota de teste (${response.status})`);
  }
  return await response.text();
}

/**
 * GET /teste/users
 * Returns UserResponse[]
 */
export async function apiListUsers(): Promise<UserResponse[]> {
  try {
    const baseUrl = getBackendBaseUrl();
    const token = getAuthToken();
    const response = await fetch(`${baseUrl}/teste/users`, {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    });
    if (!response.ok) {
      throw new Error(`Erro ao listar usuários (${response.status})`);
    }
    return await response.json();
  } catch {
    return [];
  }
}

/**
 * Tests connection to the backend server
 */
export async function testBackendConnection(): Promise<{
  ok: boolean;
  url: string;
  port: string;
  message: string;
}> {
  const baseUrl = getBackendBaseUrl();
  const port = getBackendPort();

  try {
    const res = await fetch(`${baseUrl}/auth/login`, {
      method: 'OPTIONS',
    });
    return {
      ok: true,
      url: baseUrl,
      port,
      message: `Back-end online em ${baseUrl} (HTTP ${res.status})`,
    };
  } catch {
    const isDev =
      typeof import.meta !== 'undefined' &&
      Boolean((import.meta as { env?: { DEV?: boolean } }).env?.DEV);

    if (isDev) {
      try {
        await fetch('/auth/login', {
          method: 'OPTIONS',
        });
        return {
          ok: true,
          url: `${baseUrl} (via proxy)`,
          port,
          message: `Back-end online via proxy local na porta ${port}`,
        };
      } catch {
        // ignore
      }
    }

    return {
      ok: false,
      url: baseUrl,
      port,
      message: `Não foi possível conectar ao back-end em ${baseUrl}`,
    };
  }
}

/**
 * Retrieve current cached token from localStorage
 */
export function getAuthToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

/**
 * Store token in localStorage
 */
export function setAuthToken(token: string): void {
  try {
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
    localStorage.setItem('sonic_lab_auth', 'true');
  } catch {
    // Ignore storage issues
  }
}

/**
 * Remove token from localStorage
 */
export function clearAuthToken(): void {
  try {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    localStorage.removeItem('sonic_lab_auth');
  } catch {
    // Ignore
  }
}
