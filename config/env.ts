export type AppUser = {
  username: string;
  password: string;
};

export const env = {
  baseUrl: process.env.BASE_URL ?? 'https://www.saucedemo.com',
  standardUser: {
    username: process.env.STANDARD_USER ?? 'standard_user',
    password: process.env.PASSWORD ?? 'secret_sauce',
  },
  lockedUser: {
    username: process.env.LOCKED_USER ?? 'locked_out_user',
    password: process.env.PASSWORD ?? 'secret_sauce',
  },
  errorUser: {
    username: process.env.ERROR_USER ?? 'error_user',
    password: process.env.PASSWORD ?? 'secret_sauce',
  },
};
