import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, SafeAreaView, Pressable, TouchableOpacity } from 'react-native';

export default function App() {
  return (
    <SafeAreaView style ={styles.container}>
      <Image style = {styles.img} source={{uri:'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/94.png'}}></Image>
        <Text style = {styles.title}>Gengar</Text>

        <View style = {styles.btnw}>

        <Pressable style = {({pressed}) =>[styles.btn, pressed && styles.pressed]}>
          
          <Text style = {styles}>Cadastro</Text>
          

        </Pressable>
        <TouchableOpacity activeOpacity={0.15} style = {styles.btn}>
          <Text>Login</Text>

        </TouchableOpacity>
                </View>

        {/* on click */}
        

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,   //pega a tela inteira
    backgroundColor: '#C5D1EB',
    display: "flex",
    alignItems: 'center',
    justifyContent: 'center',
    gap:10,
    
  },
  title : {
    fontSize: 50,
    fontFamily: "Arial",
    color: "white"
  },
  img: {
    width:300,
    height:200,
    
  },
  btn: {
    width: '20%',
    height:40,
    borderRadius: 20,
    borderWidth:2,
    fontSize:20,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },

  pressed: {
    backgroundColor: 'aqua',
    display:"flex"
  },

  btnw : {
    display:"flex",
    flexDirection:"row",
    gap:20
  }

})

;
