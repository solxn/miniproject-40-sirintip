import AsyncStorage from '@react-native-async-storage/async-storage'
import { useEffect,useState } from 'react'
import { FlatList, Text, TouchableOpacity, View, StyleSheet} from 'react-native'



 type Book = {
    bookName: string,
    bookPrice: string,
    bookInfo: string
 }

 export default function Home(){

      const [allBook, setAllBook] = useState<Book[]>([])

       useEffect(() => {loadBook()}, [allBook])

        async function loadBook(){
        const data = await AsyncStorage.getItem("sherlock")
        if(data != null){
            setAllBook(JSON.parse(data))
       }
    
 }

         async function removeBook(index : Number){
            const newBook = allBook.filter((_,i) => i != index)
            setAllBook(newBook)
            await AsyncStorage.setItem("sherlock",JSON.stringify(newBook))
         }


         return(
            <View>
               <Text style={MyStyle.Title}>หนังสือเรื่องเชอร์ล็อกโฮล์ม</Text>

               <FlatList
               data={allBook}
               keyExtractor={(_,i) => i.toString()}
               renderItem={({item,index})=>(
                  <View style={MyStyle.info}>
                     <Text>ชื่อ : {item.bookName.toString()}</Text>
                   <Text>ราคา : {item.bookPrice.toString()}</Text>
                   <Text>รายละเอียด : {item.bookInfo.toString()}</Text>
                 <TouchableOpacity onPress={()=>removeBook(index)}>
                     <Text style={MyStyle.button}>ลบข้อมูล</Text>
                 </TouchableOpacity>
                 <Text>-------------------------------------------------------------------------------------------------</Text>
                  </View>
          )}
        />

        </View>
    )
}

const MyStyle = StyleSheet.create({

Title: {
   textAlign:"center",
    marginBottom:10, 
    marginTop:10,
    fontWeight:700,
    backgroundColor:"#556B2F",
    color:"#F8F8FF",
    padding:10
},



info:{

backgroundColor:"#FFFFF0",
padding:15,
margin:5,
borderRadius:5
},

button:{

    color:"white",
    backgroundColor:"#CD5C5C",
    width:100,
    textAlign:"center",
    padding:3,
    marginTop:10,
    borderRadius: 5,

}


})