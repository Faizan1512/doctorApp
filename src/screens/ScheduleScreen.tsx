import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

import RecurringScheduleForm from '../components/RecurringSchedule';
import OneTimeScheduleForm from '../components/OneTimeScheduleForm';
import ScheduleList from '../components/ScheduleList';

import { colors } from '../constants/theme';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { createDoctorSlots } from '../services/thunks/auth';
import { useDispatch, useSelector } from '../services/store/store';
import { RootState } from '../services/store/store';
import { getSlot } from '../services/thunks/auth';
export interface BreakTime {
  start: string;
  end: string;
}

export interface ScheduleType {
  id: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  slotDuration: number;
  breakTime: BreakTime;
  isActive: boolean;
}

export interface OneTimeScheduleType {
  date: string;
  startTime: string;
  endTime: string;
  slotDuration: number;
  breakTime: BreakTime;
}

const ScheduleScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'create' | 'onetime' | 'view'>('create');
  const [schedules, setSchedules] = useState<ScheduleType[]>([]);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch()
  const doctor = useSelector((state: RootState) => state.doctor.user);
  const [slots, setSlots] = useState([]);
  const fetchDoctorSlots = () => {
    if (!doctor.id) return;

    setLoading(true);
    dispatch(getSlot(doctor.id, (response) => {
      setLoading(false);
      if (response.data.status === 200) {
        // Map backend data to match your ScheduleList interface
        console.log("RRRRRR",response.data)
        const formattedData = response.data.slots.map((item: any) => ({
          id: item._id,
          time: item.time,
          date: item.date,
          status: item.status, // "available" or "booked"
          isActive: item.status === "available"
        }));
        setSchedules(formattedData);
      } else {
        Alert.alert("Error", "Could not fetch slots");
      }
    }));
  };

  useEffect(() => {
    fetchDoctorSlots();
  }, [doctor.id]);
  useEffect(() => {
    // fetchSchedules();
  }, []);

  const handleCreateRecurring = async (scheduleData: any) => {
    setLoading(true);
    try {
      const newSchedule: ScheduleType = {
        id: Date.now().toString(),
        ...scheduleData,
        isActive: true,
      };
      setSchedules([...schedules, newSchedule]);
      Alert.alert('Success', 'Schedule created successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to create schedule');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateOneTime = async (scheduleData: any) => {
    setLoading(true);
    try {
      // Alert.alert('Success', `Schedule created for ${scheduleData.date}!`);
      createDoctorSlots
    } catch (error) {
      Alert.alert('Error', 'Failed to create schedule');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (id: string) => {
    try {
      setSchedules(
        schedules.map(schedule =>
          schedule.id === id ? { ...schedule, isActive: !schedule.isActive } : schedule
        )
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to update schedule');
    }
  };

  const handleDelete = (id: string) => {
    Alert.alert('Delete Schedule', 'Are you sure you want to delete this schedule?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            setSchedules(schedules.filter(schedule => schedule.id !== id));
          } catch (error) {
            Alert.alert('Error', 'Failed to delete schedule');
          }
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Schedule Management</Text>
        <Text style={styles.headerSubtitle}>Manage your availability and appointment slots</Text>
      </View>

      <View style={styles.tabContainer}>
        {/* <TouchableOpacity
          style={[styles.tab, activeTab === 'create' && styles.tabActive]}
          onPress={() => setActiveTab('create')}
        >
          <Text style={[styles.tabText, activeTab === 'create' && styles.tabTextActive]}>
            Recurring
          </Text>
        </TouchableOpacity> */}
        <TouchableOpacity
          style={[styles.tab, activeTab === 'onetime' && styles.tabActive]}
          onPress={() => setActiveTab('onetime')}
        >
          <Text style={[styles.tabText, activeTab === 'onetime' && styles.tabTextActive]}>
            One-Time
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'view' && styles.tabActive]}
          onPress={() => setActiveTab('view')}
        >
          <Text style={[styles.tabText, activeTab === 'view' && styles.tabTextActive]}>
            View All
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* {activeTab === 'create' && (
            <RecurringScheduleForm onSubmit={handleCreateRecurring} loading={loading} />
          )} */}

          {activeTab === 'onetime' && (
            <OneTimeScheduleForm onSubmit={handleCreateOneTime} loading={loading} />
          )}

          {activeTab === 'view' && (
            <ScheduleList schedules={schedules} onToggleStatus={handleToggleStatus} onDelete={handleDelete} />
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: colors.primaryColor,
    paddingHorizontal: wp('4%'),
    paddingTop: hp('6%'),
    paddingBottom: hp('2.5%'),
    borderBottomLeftRadius: wp('6%'),
    borderBottomRightRadius: wp('6%'),
  },
  headerTitle: {
    fontSize: wp('6%'),
    fontWeight: 'bold',
    color: colors.white,
    marginBottom: hp('0.5%'),
  },
  headerSubtitle: {
    fontSize: wp('3.5%'),
    color: colors.black,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    marginHorizontal: wp('4%'),
    marginTop: hp('2%'),
    borderRadius: wp('3%'),
    padding: wp('1%'),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tab: {
    flex: 1,
    paddingVertical: hp('1.5%'),
    alignItems: 'center',
    borderRadius: wp('2%'),
  },
  tabActive: {
    backgroundColor: colors.primaryColor,
  },
  tabText: {
    fontSize: wp('4%'),
    fontWeight: '600',
    color: colors.black,
  },
  tabTextActive: {
    color: colors.white,
  },
  content: {
    padding: wp('4%'),
  },
});

export default ScheduleScreen;
