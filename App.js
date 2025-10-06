import React, { Component } from 'react';
import { View, Text, StyleSheet,FlatList} from 'react-native';


class App extends Component {
    constructor(props){
        super(props);
        this.state ={
            feed:[
                {id:'1',nome:'Matheus', idade: 50, email: 'matheus@matheus.com'},
                {id:'2',nome:'Joao', idade: 22, email: 'joao@joao.com'},
                {id:'3',nome:'Henrique', idade: 39, email: 'henrique@henrique.com'},
                {id:'4',nome:'Paulo', idade: 30, email: 'paulo@paulo.com'},
                {id:'5',nome:'Carlos', idade: 31, email: 'carlosbobao@gmail.com'},
                {id:'6',nome:'Felipe', idade: 18, email: 'felipe@caramba.com'},
                {id:'7',nome:'Antonio', idade: 18, email: 'antoniopao@comovo.com'},
                {id:'8',nome:'Jose', idade: 21, email: 'eumermo@joseuai.com'},
                {id:'9',nome:'Alex', idade:30, email: 'oalex@dodurex.com'},
                {id:'10',nome:'Ozzy', idade:76, email: 'princeofuckin@d.com'}
            ]
        }
    }

  render() {
    return (
      <View style={styles.container}>
            <FlatList
            data={this.state.feed}
            keyExtractor={(item)=> item.id}
            renderItem={({item})=> <Pessoa data={item}/>}
            />
      </View>
    );
  }
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
    },
    areaPessoa:{
        backgroundColor:'#486fa1ff',
        height:110,
        marginBottom:15
   },
   textoPessoa:{
    color:'#000000ff',
    fontSize:25,
   }

})

export default App;

class Pessoa extends Component{
    render(){
        return(
            <View style={styles.areaPessoa}>
                <Text style={styles.textoPessoa}>Nome: {this.props.data.nome}</Text>
                <Text style={styles.textoPessoa}>Idade: {this.props.data.idade}</Text>
                <Text style={styles.textoPessoa}>Email: {this.props.data.email}</Text>
            </View>
        )
    }
}








