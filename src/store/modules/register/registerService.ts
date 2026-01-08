import { authApi } from '@services/api/client';
import type { ILoginResponse } from '@store/modules/auth/authTypes';
import type { IRegisterData } from './registerTypes';

async function register(registerData: IRegisterData): Promise<ILoginResponse> {
  const res = await authApi.post<ILoginResponse>(
    '/auth/register',
    registerData,
  );
  return res.data;
}

const registerService = {
  register,
};

export default registerService;
