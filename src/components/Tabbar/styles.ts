import { StyleSheet } from 'react-native';
import { colors } from '../../constants/theme';

export default StyleSheet.create({
  mainContainer: {
    flexDirection: 'row',
    height: 60, // tab bar height
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'space-around',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 5,
  },

  mainItemContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  tabbarItemContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
