import React from "react";
import {
  StyleSheet,
  View,
  Text,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  Platform,
  Alert,
} from "react-native";
import { RouteProp } from "@react-navigation/native";
import DetailsHeader from "../components/DetailsHeader";
import DetailsProfile from "../components/DetailsProfile";
import DetailsContent from "../components/DetailsContent";
import { colors as color } from "../constants/theme";
import { useEffect ,useMemo} from "react";
import { useDispatch } from "../services/store/store";
import { getDoctorAvailbleSlot } from "../services/thunks/auth";
export interface Doctor {
  id: number;
  name: string;
  speciality: string;
  experience?: string;
  image?: string;
  [key: string]: any; // fallback for missing fields
}

type DetailsRouteProp = RouteProp<{ Details: { doctor: Doctor } }, "Details">;

interface DetailsProps {
  route: DetailsRouteProp;
}

const Details: React.FC<DetailsProps> = ({ route }) => {
  const { doctor } = route.params;
  const [slots, setSlots] = React.useState<any[]>([]);
  const [selectedDate, setSelectedDate] = React.useState<string | null>(null);
  const [selectedTime, setSelectedTime] = React.useState<string | null>(null);

  const dispatch = useDispatch();
  console.log("Dontorss", doctor.id)
 useEffect(() => {
  dispatch(
    getDoctorAvailbleSlot(doctor.id, (res) => {
      if (res?.data?.status === 200) {
        console.log("available slots", res.data.slots);

        // ✅ THIS WAS MISSING
        setSlots(res.data.slots);
      }
    })
  );
}, [doctor.id]);

 const slotsByDate = React.useMemo(() => {
  if (!slots.length) return {};

  const grouped: Record<string, any[]> = {};

  slots.forEach(slot => {
    if (!slot.date) return;

    const dateKey = new Date(slot.date)
      .toISOString()
      .split("T")[0];

    if (!grouped[dateKey]) {
      grouped[dateKey] = [];
    }

    grouped[dateKey].push(slot);
  });

  console.log("GROUPED SLOTS 👉", grouped);
  return grouped;
}, [slots]);

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={color.primaryColor}
      />

      <View style={styles.headerContainer}>
        <DetailsHeader />
        <DetailsProfile doctor={doctor} />
      </View>

      {/* Content */}
      <View style={styles.contentContainer}>
        <ScrollView showsVerticalScrollIndicator={false}>
            <DetailsContent
        slotsByDate={slotsByDate}
        selectedDate={selectedDate}
        onSelectDate={setSelectedDate}
        selectedTime={selectedTime}
        onSelectTime={setSelectedTime}
      />

          {/* Bottom extra spacing */}
          <View style={{ paddingBottom: 200 }} />
        </ScrollView>
      </View>

      {/* Book Appointment Button */}
      <View style={styles.buttonWrapper}>
        <TouchableOpacity
          onPress={() =>
            Alert.alert(
              "Under Construction 😎",
              "We are under construction, please wait..."
            )
          }
          style={styles.bookButton}
        >
          <Text style={styles.bookButtonText}>Book Appointment</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Details;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.white,
  },
  headerContainer: {
    width: "100%",
    height: Platform.OS === "ios" ? 320 : 280,
    backgroundColor: color.primaryColor,
    paddingHorizontal: 30,
  },
  contentContainer: {
    flex: 1,
    backgroundColor: color.white,
    marginTop: -40,
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    padding: 30,
  },
  buttonWrapper: {
    position: "absolute",
    bottom: 30,
    left: 40,
    right: 40,
  },
  bookButton: {
    borderRadius: 20,
    backgroundColor: color.primaryColor,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  },
  bookButtonText: {
    color: color.white,
    fontSize: 16,
    fontWeight: "bold",
  },
});
