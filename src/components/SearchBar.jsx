import React from 'react';
import { StyleSheet, Image } from 'react-native';
import { SearchBar } from 'react-native-elements';
import { colors } from '../assets/theme/colors';
import Ionicon from '@react-native-vector-icons/ionicons';

// const search = require('../assets/images/search.png');
// const cancel = require('../assets/images/x.png');

class CustomSearchBar extends React.Component {
    state = {
        search: '',
    };

    updateSearch = (search) => {
        this.setState({ search });
    };


    render() {
        // const { search } = this.state;

        return (

            <SearchBar
                placeholder="Search..."
                onChangeText={this.updateSearch}
                value={this.state.search}
                containerStyle={styles.container}
                inputContainerStyle={styles.inputContainer}
                inputStyle={styles.input}
                placeholderTextColor="#888"
                searchIcon={<Ionicon name={ 'search' } size={30} color={colors.gray[400]} />}
                clearIcon={<Ionicon name={'close'} size={25} color={colors.gray[400]} onPress={() => this.updateSearch('')} />}
            />
        );
    }
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'transparent',
        borderTopWidth: 0,
        borderBottomWidth: 0,
        paddingHorizontal: 12,
        paddingTop: 20,
    },
    inputContainer: {
        backgroundColor: 'white',
        borderRadius: 30,
        height: 50,
    },
    input: {
        color: '#1C1E21',
        fontSize: 16,
    },
    
    searchImg: {
        alignItems: 'center',
        width: 30,
        height: 30,
        tintColor: colors.gray[400],
    },

    clearImg: {
        width: 20,
        height: 20,
        tintColor: colors.gray[400],
        resizeMode: 'contain',
    },
})

export default CustomSearchBar;
