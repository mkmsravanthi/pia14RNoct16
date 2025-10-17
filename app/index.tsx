import { useState } from "react";
import { Button, FlatList, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Index() {

  const [people, setPeople] = useState([{id:"1", name:"Adam"}]) 
    
  /*var people =[
  {
    id:"2",
    name:"Apple"
  },
{
    id:"3",
    name:"David"
  }]*/
  
    const [addname, setAddname] = useState("")
  return (
  <View
  style={{
    flex:1,
    justifyContent:"center",
    alignItems:"center",
  }}>
    <View style={{flexDirection:"row",margin:10}}>
    <TextInput style={{flex:1, backgroundColor:"lightgray"}}
    value={addname}
    onChangeText={setAddname}/>
    

    <Button 
    title="Add"
    onPress={()=>{
      setPeople([...people,{id:"ID"+people.length,name:addname}])
    }}
    />
    <Button 
    title="Reset"
    onPress={()=>{
      setPeople([])

    }}
    />
    </View>

    <FlatList style={{width:"100%"}}
    data={people}
    renderItem={({item})=>
      <TouchableOpacity onPress={()=>{
        setPeople(people.filter(a=>a.id!==item.id))
      }}>
    <PersonRow title={item.name} />
    </TouchableOpacity>
    
  }
    
    />
    
     
  </View>
    
  );
}
type PersonProps ={title:string}

function PersonRow({title}:PersonProps){
  return(
    <View style={{backgroundColor:"blue",height:60,marginBottom:5}}>
      <Text style={{color:"white"}}>{title}</Text>
    </View>
    
  )
}
    



/*
import { FlatList, Text, View } from "react-native";

export default function Index() {

  const people = [{
    id:"1",
    name:"Bertil"
  },
  {
    id:"2",
    name:"Apple"
  },
{
    id:"3",
    name:"David"
  }]
  
  return (
  <View
  style={{
    flex:1,
    justifyContent:"center",
    alignItems:"center",
  }}>
    <Text> Hej</Text>
    <FlatList style={{backgroundColor:"blue"}}
    data={people}
    renderItem={({item})=> <Text>{item.name}</Text>}
     />
             OR FOR TWO TEXT INPUT NEED TO WRITE INSIDE THE VIEW
    
   <FlatList style={{backgroundColor:"blue"}}
    data={people}
    renderItem={({item})=>
    <View> 
    <Text>{item.name}
    <Text>{item.name}
    </Text>
    </View>}
     />
     
  </View>
    
  );
}

        USING FUNCTION PASSING STRING THROUGH

<FlatList style={{}}
    data={people}
    renderItem={({item})=><PersonRow />
  }
    
    />

function PersonRow(){
  return(
    <View style={{backgroundColor:"blue"}}>
      <Text style={{color:"white"}}>PERSON</Text>
    </View>
    
  )
}
     FUNCTION USED TO DISPLAY STRINGS WITH NAME, ID

   <FlatList style={{}}
    data={people}
    renderItem={({item})=><PersonRow title={item.name} />
  }
    
    />
    type PersonProps ={title:string}

function PersonRow({title}:PersonProps){
  return(
    <View style={{backgroundColor:"blue"}}>
      <Text style={{color:"white"}}>{title}</Text>
    </View>
    
  )
      BETWEEN EXPORT AND RETURN ADD
      const [fruit, setFruit] =useState("Banan")  THEN IT CAN BE CALLED BY A BUTTON LIKE THIS
        SHOULD BE AFTER RETURN
      <Button 
    title="Add"
    onPress={()=>{
      people.push({id: "5", name:"Erik"})
      setFruit ("Apelsin")
    }}
    />


  */