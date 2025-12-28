
import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Alert } from 'react-native';
import SlotPreview from './SlotPreview';
import { InputComponent } from './InputComponent';
import DurationSelector from './DurationSelector';
import { PrimaryButton } from './PrimaryButton';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { colors } from '../constants/theme';interface TimeInputProps {
  label: string;
  value: string;
  onChange: (time: string) => void;
}
const TimeInput: React.FC<TimeInputProps> = ({ label, value, onChange }) => {
  return (
    <View style={{ flex: 1 }}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.timeInput}
        value={value}
        placeholder="HH:MM"
        onChangeText={onChange}
      />
    </View>
  );
};
export default TimeInput;

  const styles = StyleSheet.create({
  
timeInput: {
    borderWidth: 1,
    borderColor: colors.black,
    borderRadius: wp('2%'),
    paddingVertical: hp('1%'),
    paddingHorizontal: wp('3%'),
    fontSize: wp('4%'),
    backgroundColor: colors.white,
  }, 
  label: {
    fontSize: wp('4%'),
    color: colors.primaryColor,
    marginBottom: hp('0.5%'),
  },
  

  
});