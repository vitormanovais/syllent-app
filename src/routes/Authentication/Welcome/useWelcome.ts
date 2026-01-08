import { useEffect } from 'react';
import { AuthRoute, useAppNavigation } from '@navigation/index';

export const useWelcome = () => {
  const navigation = useAppNavigation();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate(AuthRoute.Login);
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigation]);
};
