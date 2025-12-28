import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import SlotPreview from './SlotPreview';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { colors } from '../constants/theme';
import moment from 'moment';
interface BreakTime {
  start?: string;
  end?: string;
}

export interface ScheduleType {
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  slotDuration: number;
  breakTime: BreakTime;
  isActive: boolean;
}

interface ScheduleCardProps {
  schedule: ScheduleType;
  onToggle: () => void;
  onDelete: () => void;
}
const formatDate = (isoDate?: string) => {
  if (!isoDate) return '';
  return moment(isoDate).format('ddd, MMM DD YYYY');
};


const ScheduleCard: React.FC<ScheduleCardProps> = ({ schedule, onToggle, onDelete }) => {
  return (
    <View style={[styles.card, !schedule.isActive && styles.cardInactive]}>
      <View style={styles.header}>
        <View style={styles.info}>
          <Text style={styles.day}>{schedule.time}</Text>
          <View
            style={[
              styles.badge,
              schedule.isActive ? styles.badgeActive : styles.badgeInactive,
            ]}
          >
            <Text
              style={[
                styles.badgeText,
                schedule.isActive ? styles.badgeTextActive : styles.badgeTextInactive,
              ]}
            >
              {schedule.isActive ? 'Active' : 'Inactive'}
            </Text>
          </View>
        </View>
        <View style={styles.actions}>
          <TouchableOpacity style={styles.actionButton} onPress={onToggle}>
            <Text style={styles.actionIcon}>{schedule.isActive ? '⏸' : '▶'}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, styles.deleteButton]}
            onPress={onDelete}
          >
            <Text style={styles.actionIcon}>🗑</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.details}>
        <Text style={styles.time}>
          🕐 {schedule.startTime} - {schedule.endTime}
        </Text>
        <View style={styles.durationBadge}>
          <Text style={styles.durationText}>{schedule.slotDuration} min</Text>
        </View>
      </View>

      {/* {schedule.breakTime.start && schedule.breakTime.end && (
        <Text style={styles.breakText}>
          Break: {schedule.breakTime.start} - {schedule.breakTime.end}
        </Text>
      )} */}

      <SlotPreview
        startTime={schedule.startTime}
        endTime={schedule.endTime}
        duration={schedule.slotDuration}
        // breakStart={schedule.breakTime.start}
        // breakEnd={schedule.breakTime.end}
        compact
      />
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: wp('3%'),
    padding: wp('4%'),
    marginBottom: hp('2%'),
    borderWidth: 1,
    borderColor: colors.primaryColor,
  },
  cardInactive: {
    backgroundColor: colors.white,
    opacity: 0.7,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: hp('1.5%'),
  },
  info: {
    flex: 1,
  },
  day: {
    fontSize: wp('4.5%'),
    fontWeight: 'bold',
    color: colors.primaryColor,
    marginBottom: hp('0.8%'),
  },
  badge: {
    paddingHorizontal: wp('3%'),
    paddingVertical: hp('0.5%'),
    borderRadius: wp('3%'),
    alignSelf: 'flex-start',
  },
  badgeActive: {
    backgroundColor: '#d1fae5', // can also use theme.primaryLight if defined
  },
  badgeInactive: {
    backgroundColor: colors.white,
  },
  badgeText: {
    fontSize: wp('3%'),
    fontWeight: '600',
  },
  badgeTextActive: {
    color: colors.primary,
  },
  badgeTextInactive: {
    color: colors.black,
  },
  actions: {
    flexDirection: 'row',
    gap: wp('2%'),
  },
  actionButton: {
    width: wp('9%'),
    height: wp('9%'),
    borderRadius: wp('2%'),
    backgroundColor: '#fef3c7', // can also use theme.warningLight
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButton: {
    backgroundColor: '#fee2e2', // can also use theme.errorLight
  },
  actionIcon: {
    fontSize: wp('4%'),
  },
  details: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp('3%'),
    marginBottom: hp('1%'),
  },
  time: {
    fontSize: wp('3.5%'),
    color: colors.black,
  },
  durationBadge: {
    paddingHorizontal: wp('3%'),
    paddingVertical: hp('0.5%'),
    backgroundColor: '#dbeafe', // theme.infoLight if defined
    borderRadius: wp('3%'),
  },
  durationText: {
    fontSize: wp('3%'),
    color: '#1e40af', // theme.infoDark if defined
    fontWeight: '600',
  },
  breakText: {
    fontSize: wp('3%'),
    color: colors.black,
    marginBottom: hp('1%'),
  },
});

export default ScheduleCard;
