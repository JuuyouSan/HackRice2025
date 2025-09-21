export const auth0Config = {
  domain: 'dev-vvwlc7b1ty2xdvhk.us.auth0.com',
  clientId: 'biWlpm9vhjhhseEHf5D1aaOvDAvMqtir',
  authorizationParams: {
    redirect_uri: 'http://localhost:5173',
    scope: 'openid profile email',
  },
  useRefreshTokens: true,
  cacheLocation: 'localstorage' as const,
};
