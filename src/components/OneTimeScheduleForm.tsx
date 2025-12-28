import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Alert } from 'react-native';
import SlotPreview from './SlotPreview';
import { InputComponent } from './InputComponent';
import DurationSelector from './DurationSelector';
import { PrimaryButton } from './PrimaryButton';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { colors } from '../constants/theme';
import TimeInput from './TimeInput';
import { useSelector,useDispatch } from '../services/store/store';
import { RootState } from '../services/store/store';
import { createDoctorSlots } from '../services/thunks/auth';


interface OneTimeScheduleFormProps {
  onSubmit: (data: any) => void;
  loading: boolean;
}

// Reusable TimeInput component


const OneTimeScheduleForm: React.FC<OneTimeScheduleFormProps> = ({ onSubmit }) => {
      const doctor = useSelector((state: RootState) => state.doctor); 
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    date: '',
    startTime: '09:00',
    endTime: '17:00',
    slotDuration: 15,
    breakTime: { start: '', end: '' },
  });

 const handleSubmit = () => {
    if (!formData.date || !formData.startTime || !formData.endTime) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    if (!doctor?.user?.id) {
      Alert.alert('Error', 'Doctor information not found. Please log in again.');
      return;
    }

    setLoading(true);

    // Prepare data to match backend expectations
    const payload = {
      doctorId: doctor?.user?.id,
      date: formData.date,
      startTime: formData.startTime,
      endTime: formData.endTime,
      interval: formData.slotDuration, // Mapping slotDuration to interval
    };

    dispatch(
      createDoctorSlots(payload, (response) => {
        setLoading(false);
        if (response.data.status === 201) {
          Alert.alert('Success', 'Slots created successfully');
          // Optional: Clear form or navigate
        } else {
          Alert.alert('Error', response.data?.message || 'Failed to create slots');
        }
        
      })
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Create One-Time Schedule</Text>
      <InputComponent
        label="Date *"
        placeholder="YYYY-MM-DD"
        value={formData.date}
        onChangeText={(text) => setFormData({ ...formData, date: text })}
      />
      <DurationSelector
        selected={formData.slotDuration}
        onSelect={(duration) => setFormData({ ...formData, slotDuration: duration })}
      />
      <View style={styles.row}>
        <TimeInput
          label="Start Time *"
          value={formData.startTime}
          onChange={(time) => setFormData({ ...formData, startTime: time })}
        />
        <TimeInput
          label="End Time *"
          value={formData.endTime}
          onChange={(time) => setFormData({ ...formData, endTime: time })}
        />
      </View>

      {/* <View style={styles.row}>
        <TimeInput
          label="Break Start (Optional)"
          value={formData.breakTime.start}
          onChange={(time) =>
            setFormData({ ...formData, breakTime: { ...formData.breakTime, start: time } })
          }
        />
        <TimeInput
          label="Break End (Optional)"
          value={formData.breakTime.end}
          onChange={(time) =>
            setFormData({ ...formData, breakTime: { ...formData.breakTime, end: time } })
          }
        />
      </View> */}

      <SlotPreview
        startTime={formData.startTime}
        endTime={formData.endTime}
        duration={formData.slotDuration}
        breakStart={formData.breakTime.start}
        breakEnd={formData.breakTime.end}
      />

      <PrimaryButton
        title={loading ? 'Creating...' : 'Create One-Time Schedule'}
        onPress={handleSubmit}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    borderRadius: wp('4%'),
    padding: wp('4%'),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  sectionTitle: {
    fontSize: wp('5%'),
    fontWeight: 'bold',
    color: colors.primaryColor,
    marginBottom: hp('2%'),
  },
  row: {
    flexDirection: 'row',
    gap: wp('3%'),
    marginBottom: hp('2%'),
  },
 
});

export default OneTimeScheduleForm;
