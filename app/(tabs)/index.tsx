import { View , TextInput, TouchableOpacity, Text, StyleSheet} from 'react-native';
import { useState , useEffect} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Background } from '@react-navigation/elements';

export default function Home(){
    const [value, setValue] = useState("");
    const [animalName, setAnimalName] = useState("");

    //เมื่อเปิดแอพให้ฟังชันโหลดข้อมูลทำงาน
    useEffect(() => {
        loadAnimal();
    }, []);

    //สั่งให้บันทึกข้อมูล
   async function saveAnimal(){
       await AsyncStorage.setItem("animal", value);
         setAnimalName(value);
         setValue ("");

    }
    //สั่งให้โหลดข้อมูล
    async function loadAnimal(){
        const a = await AsyncStorage.getItem("animal");
        setAnimalName(a!.toString());

    }

    //สั่งให้ลบข้อมูล
    async function removeAnimal(){
        await AsyncStorage.removeItem("animal");
        setAnimalName("");
    }

    return (
        <View style={styles.container}>
            {/* แสดงข้อความ*/}
           <Text style={{fontSize: 40, marginBottom: 20,}}>
            Animal : {animalName}

           </Text>

         {/* กรอกค่า*/}
           <TextInput style={styles.input} value={value} onChangeText={setValue}/>

           {/* ปุ่มกดบันทึก*/}
        <TouchableOpacity style={styles.button} onPress={saveAnimal}>
            <Text style={styles.buttonText}>บันทึก</Text>
        </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={removeAnimal}>
            <Text style={styles.buttonText}>ลบ</Text>
        </TouchableOpacity>
        </View>
    );
}
 const styles =  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#547792"
    },
    input: {
        borderWidth: 1,
        width : "80%",
        borderRadius:5
    }

    ,button: {
        backgroundColor: "#1C4D8D",
        padding: 10,
        marginTop: 10,
        width: "20%",
        alignItems: "center",
    }
    ,buttonText: {
        color: "#FFFFFF"
    }
    
})