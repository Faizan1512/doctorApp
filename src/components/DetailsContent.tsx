import React from "react";
import { StyleSheet, Text, View } from "react-native";
import DetailsDate from "./DetailsDate";
import DetailsTime from "./DetailsTime";
import { colors as color } from "../constants/theme";
interface Props {
  slotsByDate: Record<string, any[]>;
  selectedDate: string | null;
  onSelectDate: (date: string) => void;
  selectedTime: string | null;
  onSelectTime: (time: string) => void;
}

const DetailsContent: React.FC<Props> = ({
  slotsByDate,
  selectedDate,
  onSelectDate,
  selectedTime,
  onSelectTime,
}) => {

  console.log("slotsByDate",slotsByDate)
  return (
    <View>
      <Text style={styles.title}>About Doctor</Text>

      <View style={{ marginTop: 25 }}>
        <DetailsDate
          dates={Object.keys(slotsByDate)}
          selectedDate={selectedDate}
          onSelectDate={onSelectDate}
        />
      </View>

      <View style={{ marginTop: 25 }}>
        {selectedDate && (
          <DetailsTime
            slots={slotsByDate[selectedDate]}
            selectedTime={selectedTime}
            onSelectTime={onSelectTime}
          />
        )}
      </View>
    </View>
  );
};

export default DetailsContent;

const styles = StyleSheet.create({
  title: {
    color: color.primaryColor,
    fontSize: 20,
    fontWeight: "700",
  },
  aboutText: {
    color: "gray",
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "400",
  },
  readMore: {
    color: color.secondaryColor,
    fontWeight: "700",
  },
});
