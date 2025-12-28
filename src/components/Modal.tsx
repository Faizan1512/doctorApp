// TimePickerModal.tsx
import React from 'react';
import { Modal, View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
// import { X } from 'react-native-feather'; // or your icon library
import { PrimaryButton } from './PrimaryButton';
import { colors } from '../constants/theme';

import { widthPercentageToDP as wp ,heightPercentageToDP as hp } from 'react-native-responsive-screen';
interface TimePickerModalProps {
  visible: boolean;
  onClose: () => void;
  onSelect: (value: string) => void;
  currentValue: string;
}

const TimePickerModal: React.FC<TimePickerModalProps> = ({
  visible,
  onClose,
  onSelect,
  currentValue,
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableOpacity
        style={styles.modalOverlay}
        activeOpacity={1}
        onPress={onClose}
      >
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Select Time</Text>
            <PrimaryButton
            title='Modal'
              onPress={onClose}
              style={{ padding: 6, backgroundColor: 'transparent', elevation: 0 }}
            >
              {/* <X color={colors.grey} size={24} /> */}
            </PrimaryButton>
          </View>

          <TextInput
            style={styles.timeInput}
            placeholder="HH:MM"
            value={currentValue}
            onChangeText={onSelect}
            keyboardType="numbers-and-punctuation"
            maxLength={5}
          />

          <Text style={styles.timeHint}>
            Format: HH:MM (e.g., 09:00, 14:30)
          </Text>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
 modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },

  modalContent: {
    backgroundColor: colors.white,
    borderTopLeftRadius: wp(6),
    borderTopRightRadius: wp(6),
    padding: wp(6),
    paddingBottom: hp(5),
  },

  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(2),
  },

  modalTitle: {
    fontSize: wp(5),
    fontWeight: 'bold',
    color: colors.primaryColor,
  },
timeInput: {
    backgroundColor: colors.lightGrey,
    borderWidth: 1,
    borderColor: colors.greyBackgroundForLoanDetails,
    borderRadius: wp(3),
    paddingHorizontal: wp(4),
    paddingVertical: hp(1.5),
    fontSize: wp(4.5),
    color: colors.primaryColor,
    textAlign: 'center',
    fontWeight: '600',
  },
  timeHint: {
    fontSize: 12,
    color: '#64748b',
    textAlign: 'center',
    marginTop: 8,
  },
});

export default TimePickerModal;
