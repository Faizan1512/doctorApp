import React from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { colors as color } from "../constants/theme";

interface WeekButtonProps {
  day: string;
  date: number;
  index: number;
  isSelected: boolean;
  onPress: () => void;
}

interface Props {
  dates: string[]; // ["2025-12-20", "2025-12-21"]
  selectedDate: string | null;
  onSelectDate: (date: string) => void;
}

const WeekButton: React.FC<WeekButtonProps> = ({
  day,
  date,
  index,
  isSelected,
  onPress,
}) => (
  <TouchableOpacity
    style={[
      styles.button,
      {
        marginLeft: index === 0 ? 0 : 15,
        borderWidth: isSelected ? 1 : 0,
        borderColor: isSelected ? color.primaryColor : undefined,
      },
    ]}
    onPress={onPress}
  >
    <Text
      style={[
        styles.buttonText,
        {
          color: isSelected ? color.primaryColor : "gray",
          fontWeight: isSelected ? "700" : "400",
        },
      ]}
    >
      {day}
    </Text>

    <Text
      style={[
        styles.buttonText,
        {
          color: isSelected ? color.primaryColor : "gray",
          fontWeight: isSelected ? "700" : "400",
        },
      ]}
    >
      {date}
    </Text>
  </TouchableOpacity>
);

const DetailsDate: React.FC<Props> = ({
  dates,
  selectedDate,
  onSelectDate,
}) => {
  const firstDate = dates?.[0]
    ? new Date(dates[0])
    : null;

  return (
    <View>
      {/* Header */}
      <View style={styles.rowBetween}>
        <Text style={styles.title}>Select Date</Text>

        {firstDate && (
          <Text style={[styles.title, { color: "gray" }]}>
            {firstDate.toLocaleDateString("en-US", {
              month: "long",
              year: "numeric",
            })}
          </Text>
        )}
      </View>

      {/* Dates */}
      <View style={styles.container}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {dates.map((dateString, index) => {
            const dateObj = new Date(dateString);

            return (
              <WeekButton
                key={dateString}
                index={index}
                day={dateObj.toLocaleDateString("en-US", {
                  weekday: "short",
                })}
                date={dateObj.getDate()}
                isSelected={selectedDate === dateString}
                onPress={() => onSelectDate(dateString)}
              />
            );
          })}
        </ScrollView>
      </View>
    </View>
  );
};

export default DetailsDate;

const styles = StyleSheet.create({
  title: {
    color: color.primaryColor,
    fontSize: 20,
    fontWeight: "700",
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  container: {
    marginTop: 20,
  },
  button: {
    paddingVertical: 13,
    paddingHorizontal: 14,
    borderRadius: 25,
    backgroundColor: "#F8F8F8",
  },
  buttonText: {
    textAlign: "center",
    marginTop: 5,
    fontSize: 16,
  },
});
