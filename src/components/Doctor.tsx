import React, { useEffect, useState } from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { colors } from "../constants/theme";
import { useDispatch } from "../services/store/store";
import { getAllDoctor } from "../services/thunks/auth";
interface DoctorItem {
  id: number;
  name: string;
  position: string;
  profilePhoto: string;
  phone:string
}



const Doctor: React.FC = () => {

  const [doctorList, setDoctorList]= useState([])
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
    console.log("Dontorss")
     useEffect(() => {
       dispatch(getAllDoctor((res) => {
         console.log("DOCTORSSS", res?.data)
         if (res.data.status===200){
          setDoctorList(res.data.doctors)
         }
   
       }))
     }, [])
     console.log("doctorLISSSSt",doctorList)
  return (
    <View style={{ marginTop: 25 }}>
      <Text style={styles.title}>Our Doctors</Text>

      {doctorList?.map((item : DoctorItem) => (
        <Pressable
          key={item.id}
          onPress={() => navigation.navigate("DetailsScreen", { doctor: item })}
          style={{
            alignItems: "center",
            justifyContent: "space-between",
            flexDirection: "row",
            marginTop: 15,
            paddingVertical: 10,
            paddingHorizontal: 10,
            backgroundColor: colors.white,
            shadowColor: "#000",
            shadowOpacity: 0.1,
            shadowOffset: { height: 0.2, width: 0.2 },
            elevation: 1,
            borderRadius: 20,
          }}
        >
          <View
            style={{
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "row",
              gap: 10,
            }}
          >
            <Image
              source={
          {   uri:  "https://www.shutterstock.com/image-photo/healthcare-medical-staff-concept-portrait-600nw-2281024823.jpg",
             } }
              style={{ width: 55, height: 55, borderRadius: 15 }}
            />
            <View>
              <Text
                style={{
                  fontWeight: "bold",
                  color: colors.black,
                  fontSize: 18,
                  letterSpacing: 0.5,
                }}
              >
                {item.name}
              </Text>
              <Text
                style={{
                  fontWeight: "400",
                  color: "gray",
                  fontSize: 14,
                  marginTop: 4,
                }}
              >
                {item.phone}
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={{
              padding: 12,
              borderRadius: 15,
              backgroundColor: colors.primaryLight,
              height: 50,
              width: 50,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text>icons</Text>
          </TouchableOpacity>
        </Pressable>
      ))}

      <View style={{ paddingBottom: 100 }} />
    </View>
  );
};

export default Doctor;

const styles = StyleSheet.create({
  title: {
    color: colors.primaryColor,
    fontSize: 20,
    fontWeight: "700",
  },
});
