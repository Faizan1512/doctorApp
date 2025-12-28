import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView ,Alert} from 'react-native';

import SlotPreview from './SlotPreview';
import DurationSelector from './DurationSelector';
import DaySelector from './DaySelector';
import { InputComponent } from './InputComponent';
import { PrimaryButton } from './PrimaryButton';
import TimeInput from './TimeInput';
interface RecurringScheduleFormProps {
  onSubmit: (data: any) => void;
  loading: boolean;
}

const RecurringScheduleForm: React.FC<RecurringScheduleFormProps> = ({ onSubmit, loading }) => {
  const [formData, setFormData] = useState({
    dayOfWeek: 'Monday',
    startTime: '09:00',
    endTime: '17:00',
    slotDuration: 15,
    breakTime: { start: '', end: '' },
  });

  const handleSubmit = () => {
    if (!formData.startTime || !formData.endTime) {
     Alert. alert('Please fill in all required fields');
      return;
    }
    onSubmit(formData);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Create Recurring Weekly Schedule</Text>

      <DaySelector
        selected={formData.dayOfWeek}
        onSelect={(day) => setFormData({ ...formData, dayOfWeek: day })}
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

      <View style={styles.row}>
        <TimeInput
          label="Break Start (Optional)"
          value={formData.breakTime.start}
          onChange={(time) => setFormData({ 
            ...formData, 
            breakTime: { ...formData.breakTime, start: time }
          })}
        />
        <TimeInput
          label="Break End (Optional)"
          value={formData.breakTime.end}
          onChange={(time) => setFormData({ 
            ...formData, 
            breakTime: { ...formData.breakTime, end: time }
          })}
        />
      </View>

      <SlotPreview
        startTime={formData.startTime}
        endTime={formData.endTime}
        duration={formData.slotDuration}
        breakStart={formData.breakTime.start}
        breakEnd={formData.breakTime.end}
      />

      <PrimaryButton
        title={loading ? 'Creating...' : 'Create Recurring Schedule'}
        onPress={handleSubmit}
        // disabled={loading}
        // icon="plus"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
});

export default RecurringScheduleForm;