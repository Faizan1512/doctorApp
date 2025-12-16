import { StyleSheet } from 'react-native';
import { heightPercentageToDP } from 'react-native-responsive-screen';

const colors = {
  primary: '#00CC76',
  primaryDark: '#00CC76',
  accent: '#00CC76',

  greyText: '#707070',
  green: '#00CC76',
  darkGreen: '#00A55F',
  darkRed: '#9A2323',
  lightGrey: '#F4F5F7',
  grey: '#CAD1DE',
  greyBackgroundForLoanDetails: '#D1D4DD',
  darkGrey: '#9A9FA8',
  commentGrey: '#F2F3F6',
  white: '#FFFFFF',
  darkBlue: '#2D4C5E',
  red: '#FF2626',
  yellow: '#FDC337',
  purple: '#5E56BA',
  darkRed2: '#BF3131',
  black: '#707070',
  opacity: '#4D707070',
  darkOpacity: '#8C707070',
  weatherNonSelectedBtn: '#7AFFFFFF',
  invisible: '#00FFFFFF',
  //  primaryColor: "#553B9C",
  primaryLight: "#F6F4FB",
  secondaryColor: "#FF9B55",
  primaryColor:'#0f172a',

  primaryLighter: "#EDEFFD",
};

const dimensions = {
  height38: 38,
  padding15: 15,
  text15: 15,
  text17: 17,
  text22: 22,
  text24: 24,
  text18: 18,
  text16: 16,
  text14: 14,
  text10: 10,
};

const styles = StyleSheet.create({
  // === Text Styles ===
  bigHeading: { fontSize: dimensions.text22 },
  veryBigHeading: { fontSize: dimensions.text24 },
  normalHeading: { fontSize: dimensions.text18 },
  normalText: { fontSize: dimensions.text16 },
  smallText: { fontSize: dimensions.text14 },
  verySmallText: { fontSize: dimensions.text10 },

  // === Inputs ===
  editText: {
    height: dimensions.height38,
    width: '100%',
    paddingLeft: dimensions.padding15,
    paddingRight: dimensions.padding15,
    fontSize: dimensions.text15,
    color: colors.greyText,
    borderRadius: 6,
    backgroundColor: colors.white,
    elevation: 2,
  },

  // === Buttons ===
  greenButton: {
    height: heightPercentageToDP(5),
    width: '100%',
    backgroundColor: colors.green,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
    elevation: 2,

  },
  greyButton: {
    height: dimensions.height38,
    width: '100%',
    backgroundColor: colors.grey,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
    elevation: 2,
  },
  greenBorderButton: {
    height: heightPercentageToDP(5),
    width: '100%',
    borderWidth: 2,
    borderColor: colors.green,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
  },

  greenButtonText: {
    fontSize: dimensions.text17,
    fontWeight: 'bold',
    color: colors.white,
  },
  greyButtonText: {
    fontSize: dimensions.text17,
    fontWeight: 'bold',
    color: colors.white,
  },
  greenBorderButtonText: {
    fontSize: dimensions.text17,
    fontWeight: 'bold',
    color: colors.green,
  },
});

export { colors, styles ,dimensions};
