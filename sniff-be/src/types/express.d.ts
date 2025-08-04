import { CredentialResponse } from './interface';

declare global {
  namespace Express {
    interface Request {
      user?: CredentialResponse;
    }
  }
}
