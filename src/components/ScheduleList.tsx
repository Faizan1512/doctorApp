import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ScheduleCard, { ScheduleType } from './ScheduleCard';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { colors } from '../constants/theme';
interface ScheduleListProps {
  schedules: ScheduleType[];
  onToggleStatus: (id: string) => void;
  onDelete: (id: string) => void;
}

const ScheduleList: React.FC<ScheduleListProps> = ({ schedules, onToggleStatus, onDelete }) => {
  if (schedules.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No schedules created yet</Text>
      </View>
    );
  }
console.log("psncoi[sdnc",schedules)
  return (
    <View>
      <Text style={styles.title}>Your Schedules</Text>
      {schedules?.map(schedule => (
        <ScheduleCard
          key={schedule.id}
          schedule={schedule}
          onToggle={() => onToggleStatus(schedule.id)}
          onDelete={() => onDelete(schedule.id)}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: hp('10%'),
    backgroundColor: colors.white,
    borderRadius: wp('4%'),
  },
  emptyText: {
    fontSize: wp('4%'),
    color: colors.black,
  },
  title: {
    fontSize: wp('5%'),
    fontWeight: 'bold',
    color: colors.black,
    marginBottom: hp('2%'),
  },
});

export default ScheduleList;
