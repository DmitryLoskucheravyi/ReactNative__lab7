import React from 'react';
import { View, FlatList, StyleSheet, SafeAreaView } from 'react-native';
import { useSelector } from 'react-redux';
import { useRouter } from 'expo-router';
import { ProductCard } from '../../components/ProductCard';

export default function HomeScreen() {
  const router = useRouter();
  const products = useSelector((state) => state.products.items);

  const handleProductPress = (product) => {
    router.push({
      pathname: '/details/[id]',
      params: { id: product.id },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => handleProductPress(item)}
          />
        )}
        contentContainerStyle={styles.contentContainer}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  contentContainer: {
    padding: 16,
  },
});
