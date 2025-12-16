import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { colors as color} from "../constants/theme";
interface Doctor {
  name: string;
  position: string;
  profilePhoto?: string;
}

interface DetailsProfileProps {
  doctor: Doctor;
}

const DetailsProfile: React.FC<DetailsProfileProps> = ({ doctor }) => {
  return (
    <View style={styles.container}>
      <View>
        <Image
          source={{ uri: "https://www.shutterstock.com/image-photo/healthcare-medical-staff-concept-portrait-600nw-2281024823.jpg" }}
          style={styles.profileImage}
        />

        <Text style={styles.ratingText}>
          4.5 
        </Text>
      </View>

      <View>
        <Text style={styles.name}>{doctor?.name}</Text>
        <Text style={styles.position}>{doctor?.position}</Text>

        <Text style={styles.experience}>15+ years of experience</Text>

        <Text style={styles.patients}>
          4489+{" "}
          <Text style={styles.patientSubText}>Patients stories</Text>
        </Text>
      </View>
    </View>
  );
};

export default DetailsProfile;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 20,
    marginTop: 30,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 20,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: "700",
    color: color.white,
    textAlign: "center",
    marginTop: 8,
  },
  name: {
    fontSize: 22,
    fontWeight: "700",
    color: color.white,
  },
  position: {
    fontSize: 16,
    fontWeight: "500",
    color: "#B1A3D2",
    marginTop: 4,
  },
  experience: {
    fontSize: 18,
    fontWeight: "700",
    color: color.white,
    marginTop: 4,
  },
  patients: {
    fontSize: 16,
    fontWeight: "bold",
    color: color.white,
    marginTop: 4,
    textDecorationLine: "underline",
  },
  patientSubText: {
    fontWeight: "400",
    letterSpacing: 0.5,
  },
});
