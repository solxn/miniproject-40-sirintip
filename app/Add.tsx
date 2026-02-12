import AsyncStorage from '@react-native-async-storage/async-storage'
import { useEffect, useState  } from 'react'
import { StyleSheet,Text,TextInput,TouchableOpacity,View } from 'react-native'

export default function Add(){
    const [name,setName] = useState("")
    const [price,setPrice] = useState("")
    const [info,setInfo] = useState("")
    const [allBook,setAllBook] = useState("")

    useEffect(()=>{
        loadBook()
    },[allBook])

    async function loadBook(){
        const data = await AsyncStorage.getItem("sherlock")
        if(data != null){
            setAllBook(JSON.parse(data))
        }
    }

 async function addBook(){
    const sherlock = {
        bookName: name,
        bookPrice: price,
        bookInfo: info
    }

    console.log(sherlock)

    const newBook = [...allBook, sherlock]
    await AsyncStorage.setItem("sherlock", JSON.stringify(newBook))

    setName("")
    setPrice("")
    setInfo("")
 }

    return(
        <View style={myStyle.v}>
            <Text>เพิ่มหนังสือ {name} | {price} | {info} </Text>
            <TextInput value={name} style={myStyle.input} onChangeText={setName} placeholder='กรอกชื่อเล่ม'/>
            <TextInput value={price} style={myStyle.input} onChangeText={setPrice} placeholder='กรอกราคาเล่ม'/>
            <TextInput value={info} style={myStyle.input} onChangeText={setInfo} placeholder='กรอกรายละเอียดเล่ม'/>

            <TouchableOpacity onPress={addBook}>
                <Text style={myStyle.button}>บันทึก</Text>
            </TouchableOpacity>
        </View>
    )

}


const myStyle = StyleSheet.create({
    input:{
        width:"80%",
        borderWidth:1,
        borderRadius:5,
        marginTop:10,
    },

    v:{
        alignItems:"center",
        marginTop:"50%"
    },

    button:{
        marginTop:20,
        backgroundColor:"black",
        color:"white",
        padding:10,
        borderRadius:5
    }
})