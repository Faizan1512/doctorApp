import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { colors } from '../constants/theme';
interface DurationSelectorProps {
  selected: number;
  onSelect: (duration: number) => void;
}

const DURATIONS = [15, 20, 30, 45, 60];

const DurationSelector: React.FC<DurationSelectorProps> = ({ selected, onSelect }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Slot Duration (minutes) *</Text>
      <View style={styles.buttonContainer}>
        {DURATIONS.map(duration => (
          <TouchableOpacity
            key={duration}
            style={[styles.button, selected === duration && styles.buttonActive]}
            onPress={() => onSelect(duration)}
          >
            <Text style={[styles.buttonText, selected === duration && styles.buttonTextActive]}>
              {duration}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: hp('2%'),
  },
  label: {
    fontSize: wp('4%'),
    fontWeight: '600',
    color: colors.primaryColor,
    marginBottom: hp('1%'),
  },
  buttonContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: wp('2%'),
  },
  button: {
    paddingHorizontal: wp('4%'),
    paddingVertical: hp('1.5%'),
    backgroundColor: colors.white,
    borderRadius: wp('5%'),
    borderWidth: 1,
    borderColor: colors.primaryColor,
    minWidth: wp('18%'),
    alignItems: 'center',
  },
  buttonActive: {
    backgroundColor: colors.primaryColor,
    borderColor: colors.primaryColor,
  },
  buttonText: {
    fontSize: wp('3.5%'),
    fontWeight: '600',
    color: colors.black,
  },
  buttonTextActive: {
    color: colors.white,
  },
});

export default DurationSelector;
