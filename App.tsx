import { StatusBar } from 'expo-status-bar';
import { Dimensions, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProductScreen from './src/views/Products';
import { Provider } from 'react-redux';
import { store } from './src/viewModels/store';

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaView  style={[styles.container,{paddingTop:StatusBar.length}]}>
          <ProductScreen/>
        <StatusBar style="dark" />
      </SafeAreaView>
    </Provider>
    
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    height:Dimensions.get('screen').height
  },
});
