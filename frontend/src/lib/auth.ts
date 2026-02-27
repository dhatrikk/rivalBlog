export function setToken(token: string) {
  localStorage.setItem('token', token);
  window.dispatchEvent(new Event('auth-change'));
}

export function getToken() {
  return localStorage.getItem('token');
}

export function logout() {
  localStorage.removeItem('token');
  window.dispatchEvent(new Event('auth-change'));
}