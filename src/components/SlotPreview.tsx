import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { colors } from '../constants/theme';
interface SlotPreviewProps {
  startTime: string;
  endTime: string;
  duration: number;
  breakStart?: string;
  breakEnd?: string;
  compact?: boolean;
}

const calculateSlots = (start: string, end: string, duration: number, breakStart?: string, breakEnd?: string) => {
  const slots: string[] = [];
  const [startH, startM] = start.split(':').map(Number);
  const [endH, endM] = end.split(':').map(Number);
  
  let current = startH * 60 + startM;
  const endTime = endH * 60 + endM;
  
  const breakStartMin = breakStart ? breakStart.split(':').map(Number).reduce((h, m) => h * 60 + m) : null;
  const breakEndMin = breakEnd ? breakEnd.split(':').map(Number).reduce((h, m) => h * 60 + m) : null;

  while (current + duration <= endTime) {
    if (breakStartMin && breakEndMin && current >= breakStartMin && current < breakEndMin) {
      current += duration;
      continue;
    }
    
    const hour = Math.floor(current / 60);
    const minute = current % 60;
    slots.push(`${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`);
    current += duration;
  }
  
  return slots;
};

const SlotPreview: React.FC<SlotPreviewProps> = ({ 
  startTime, 
  endTime, 
  duration, 
  breakStart, 
  breakEnd,
  compact = false 
}) => {
  if (!startTime || !endTime) return null;

  const slots = calculateSlots(startTime, endTime, duration, breakStart, breakEnd);
  const displaySlots = compact ? slots.slice(0, 8) : slots.slice(0, 10);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{compact ? 'Slots:' : 'Preview Slots:'}</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.slotsContainer}>
          {displaySlots.map((slot, idx) => (
            <View key={idx} style={[styles.slotChip, compact && styles.slotChipCompact]}>
              <Text style={[styles.slotText, compact && styles.slotTextCompact]}>{slot}</Text>
            </View>
          ))}
          {slots.length > displaySlots.length && (
            <View style={[styles.slotChip, compact && styles.slotChipCompact]}>
              <Text style={[styles.slotText, compact && styles.slotTextCompact]}>
                +{slots.length - displaySlots.length}
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
      <Text style={styles.subtext}>Total slots: {slots.length}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    borderRadius: wp('3%'),
    paddingHorizontal: wp('4%'),
    paddingVertical: hp('2%'),
    marginBottom: hp('2%'),
    borderWidth: 1,
    borderColor: colors.primaryColor,
  },
  title: {
    fontSize: wp('4%'),
    fontWeight: '600',
    color: colors.primaryColor,
    marginBottom: hp('1.5%'),
  },
  slotsContainer: {
    flexDirection: 'row',
    gap: wp('2%'),
  },
  slotChip: {
    paddingHorizontal: wp('4%'),
    paddingVertical: hp('1%'),
    backgroundColor: colors.white,
    borderRadius: wp('2%'),
    borderWidth: 1,
    borderColor: colors.primaryColor,
    justifyContent: 'center',
    alignItems: 'center',
  },
  slotChipCompact: {
    paddingHorizontal: wp('3%'),
    paddingVertical: hp('0.8%'),
  },
  slotText: {
    fontSize: wp('3.5%'),
    color: colors.primaryColor,
    fontWeight: '500',
  },
  slotTextCompact: {
    fontSize: wp('3%'),
  },
  subtext: {
    marginTop: hp('1%'),
    fontSize: wp('3%'),
    color: colors.black,
  },
});

export default SlotPreview;
