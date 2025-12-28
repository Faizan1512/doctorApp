import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { colors } from '../constants/theme';

interface DaySelectorProps {
  selected: string;
  onSelect: (day: string) => void;
}

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const DaySelector: React.FC<DaySelectorProps> = ({ selected, onSelect }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Day of Week *</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.scrollContent}>
          {DAYS.map(day => (
            <TouchableOpacity
              key={day}
              style={[styles.dayButton, selected === day && styles.dayButtonActive]}
              onPress={() => onSelect(day)}
            >
              <Text style={[styles.dayText, selected === day && styles.dayTextActive]}>
                {day.slice(0, 3)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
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
  scrollContent: {
    flexDirection: 'row',
    gap: wp('2%'),
  },
  dayButton: {
    paddingHorizontal: wp('4%'),
    paddingVertical: hp('1.5%'),
    backgroundColor: colors.white,
    borderRadius: wp('5%'),
    borderWidth: 1,
    borderColor: colors.primaryColor,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dayButtonActive: {
    backgroundColor: colors.primaryColor,
    borderColor: colors.white,
  },
  dayText: {
    fontSize: wp('3.5%'),
    fontWeight: '600',
    color: colors.black,
  },
  dayTextActive: {
    color: colors.white,
  },
});

export default DaySelector;
