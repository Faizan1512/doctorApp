import React from 'react';
import { View, Pressable, Image, Text, Platform, ImageStyle } from 'react-native';
import { colors } from '../../constants/theme';
import styles from './styles';
import { logo } from '../../assets/images';
const TabBar = ({ state, descriptors, navigation }: any) => {
  const icons: Record<string, any> = {
    TabHome: logo,
    ProfileScreen: logo,
    MashwaraScreen: logo,
  };

  return (
    <View style={styles.mainContainer}>
      {state.routes.map((route: any, index: number) => {
        const { options } = descriptors[route.key];
        const label = options.tabBarLabel ?? options.title ?? route.name;
        const icon = icons[route.name];
        const isFocused = state.index === index;

        const isCenter = route.name === 'TabOrderHistory';
        const iconSize = isCenter ? 60 : 30;

        // Center icon floats above tab bar
        const iconStyle: ImageStyle = isCenter
          ? {
            width: iconSize,
            height: iconSize,
            position: 'absolute',
            top: Platform.OS === 'ios' ? -30 : -45,
          }
          : {
            width: iconSize,
            height: iconSize,
          };

        const onPress = () => {
          const event = navigation.emit({ type: 'tabPress', target: route.key });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <Pressable
            key={index}
            onPress={onPress}
            style={[styles.mainItemContainer, isCenter && { flex: 1, alignItems: 'center' }]}
          >
            <Image source={icon} style={iconStyle} resizeMode="contain" />
            {!isCenter && (
              <Text style={{ color: isFocused ? colors.black : colors.grey, fontSize: 12 }}>
                {label}
              </Text>
            )}
          </Pressable>
        );
      })}
    </View>
  );
};

export default TabBar;
