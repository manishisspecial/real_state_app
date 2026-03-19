// API base: same origin in production (''), or REACT_APP_API_URL, or localhost:5000 in dev
export const API_BASE =
  process.env.REACT_APP_API_URL !== undefined
    ? process.env.REACT_APP_API_URL
    : process.env.NODE_ENV === 'production'
    ? ''
    : 'http://localhost:5000';
