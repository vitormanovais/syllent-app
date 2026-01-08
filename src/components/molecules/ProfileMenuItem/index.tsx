import React from 'react';
import * as S from './styles';
import { ProfileMenuItemProps } from './types';

export const ProfileMenuItem: React.FC<ProfileMenuItemProps> = ({
  icon: Icon,
  label,
  onPress,
  variant = 'default',
}) => {
  const IconStyled = S.IconOption(Icon);
  return (
    <S.Container onPress={onPress}>
      <IconStyled variant={variant} />

      <S.Label variant={variant}>{label}</S.Label>

      <S.ChevronIcon variant={variant} />
    </S.Container>
  );
};
