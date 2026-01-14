import React,{useState, useEffect} from 'react';
import { FlatList, StatusBar, Text, TextInput, View, Image, StyleSheet} from 'react-native';

let originalData = [];

const App = () => {
  const [myData, setMyData] = useState([]);

  useEffect(() => {
      const myurl = "https://onlinecardappwebservice-2h15.onrender.com/allcards"
      fetch (myurl)
          .then((response) => {
            return response.json()
          })
      .then((myJson) => {
        setMyData(myJson);
        originalData = myJson;
      })
  }, []);

  const FilterData = (text) => {
      if (text != '') {
          let myFilterData = originalData.filter((item) =>
              item.card_name.toLowerCase().includes(text.toLowerCase())
          );
          setMyData(myFilterData);
      } else {
          setMyData(originalData);
      }
    }

  const renderItem = ({item, index}) => {
    return (
        <View style={styles.card}>
            <View style={styles.textContainer}>
                <Text style={styles.cardName}>{item.card_name}</Text>
            </View>
            <Image source = {{uri: item.card_pic}} style={styles.image} />
        </View>
    );
  };

  return (
      <View style = {styles.container}>
        <StatusBar/>
        <Text style = {styles.label}>Search:</Text>
        <TextInput style={styles.searchBar} onChangeText = {(text) =>{[FilterData(text)]}}/>
        <FlatList data={myData} renderItem={renderItem} />
      </View>
  );
}

const styles = StyleSheet.create({
    container: {
        padding: 10,
        marginTop: 20,
    },
    label: {
        fontSize: 16,
        marginBottom: 5,
    },
    searchBar: {
        borderWidth: 1,
        borderRadius: 5,
        padding: 8,
        marginBottom: 10,
    },
    card: {
        flexDirection: 'row',
        borderWidth: 1,
        borderRadius: 8,
        padding: 10,
        marginBottom: 10,
        alignItems: 'center',
        backgroundColor: '#f9f9f9',
    },
    textContainer: {
        flex: 1,
        paddingRight: 10,
    },
    image: {
        width: 150,
        height: 210,
        resizeMode: 'contain',
        marginBottom: 8,
    },
    cardName: {
        fontSize: 16,
        fontWeight: 'bold',
    },
});


export default App;
