import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator, Dimensions, StyleSheet } from 'react-native';
import { useAppDispatch, useAppSelector } from '../viewModels/store';
import { getProducts } from '../viewModels/productSlice';
import { Image } from "expo-image";
import { FlashList } from '@shopify/flash-list';
import { Product } from '../models/Product';

const ProductScreen = () => {
    type ProductState = {
    products: Product[];
    loading: boolean;
    error: string | null;
    };
  const dispatch = useAppDispatch();
  const { products, loading, error }:ProductState = useAppSelector(state => state.root.productReducer);

  useEffect(() => {
    dispatch(getProducts());
  }, []);

  if (loading) return <ActivityIndicator />;
  if (error) return <Text>{error}</Text>;

  return (
    <FlashList
      data={products}
      keyExtractor={(item) => item.id.toString()}
      ItemSeparatorComponent={()=><View style={{height:20}}></View>}
      contentContainerStyle={{
        left:20
      }}
      renderItem={({ item }) => (
        <View style={{
            width:Dimensions.get('screen').width/1.1,
            height:200,
            borderRadius:30,
            display:'flex',
            flexDirection:'row'
        }}>
          <Image
            style={styles.image}
            source={{ uri: item.images[0] }}
            contentFit="cover"
            transition={1000}
          />
          <View style={{
            height:200,
            width:Dimensions.get('screen').width/1.1-200,
            borderTopRightRadius:30,
            borderBottomRightRadius:30
          }}>
            <Text style={{fontFamily:'San Francisco',fontSize:43}}>$ {item.price}</Text>
            <Text style={{fontFamily:'San Francisco',fontSize:18}}>{item.title}</Text>
          </View>
        </View>
      )}
    />
  );
};

const styles = StyleSheet.create({
      container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      },
      image: {
        width: 200,
        height: 200,
        borderTopLeftRadius:30,
        borderBottomLeftRadius:30
      },
    });

export default ProductScreen;
