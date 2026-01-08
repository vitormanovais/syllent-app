import React from 'react';
import { ScrollView } from 'react-native';
import { Text } from '@components/atoms/Text';
import { Dropdown, DropdownOption } from '@components/atoms/Dropdown';
import { BannerCarousel } from '@components/molecules/BannerCarousel';
import { WeatherCard } from '@components/molecules/WeatherCard';
import { PoolCard } from '@components/molecules/PoolCard';
import { IconSvg } from '@components/atoms/IconSvg';
import { Icon } from '@assets/icons';
import * as S from './styles';
import { useHomeTab } from './useHomeTab';

export const HomeTab = () => {
  const {
    setSelectedHome,
    showAddMenu,
    setShowAddMenu,
    banners,
    homeOptions,
    addOptions,
  } = useHomeTab();

  return (
    <S.Container>
      <S.Header>
        <Dropdown
          value={'Minhas casas'}
          options={homeOptions}
          onSelect={option => setSelectedHome(option.label)}
        />

        <S.AddButton onPress={() => setShowAddMenu(!showAddMenu)}>
          <IconSvg icon={Icon.plus} height={24} width={24} />
        </S.AddButton>

        {showAddMenu && (
          <S.AddMenuContainer>
            {addOptions.map((option: DropdownOption) => (
              <S.AddMenuItem
                key={option.id}
                onPress={() => {
                  option.onPress?.();
                  setShowAddMenu(false);
                }}
              >
                {option.icon && (
                  <S.AddMenuIconContainer>
                    <IconSvg icon={option.icon} height={20} width={20} />
                  </S.AddMenuIconContainer>
                )}
                <Text variant="bodyMediumRegular">{option.label}</Text>
              </S.AddMenuItem>
            ))}
          </S.AddMenuContainer>
        )}
      </S.Header>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <BannerCarousel banners={banners} />

        <S.Section>
          <S.SectionHeader>
            <Text variant="headingLarge">Dashboard</Text>
            <S.EditButton>
              <Text variant="bodyMediumRegular" color="#0891B2">
                Editar
              </Text>
            </S.EditButton>
          </S.SectionHeader>

          <WeatherCard />

          <PoolCard
            name="Minha piscina A"
            onPress={() => console.log('Ver detalhes')}
            onAddData={() => console.log('Adicionar dados')}
          />
        </S.Section>
      </ScrollView>
    </S.Container>
  );
};
