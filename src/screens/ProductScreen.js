
import { Image, FlatList, Pressable,StyleSheet} from "react-native";
import {useSelector,useDispatch} from 'react-redux';
import { productsSlice } from "../store/productsSlice";

const ProductScreen =({navigation}) => {
	const dispatch=useDispatch();

	const products = useSelector(state=> state.products.products)
	return(
		<FlatList data={products} renderItem={({item}) => (
			<Pressable
				onPress={() =>{dispatch(productsSlice.actions.setSelecteProduct(item.id))
					navigation.navigate('Products Details')
				}}
				style={styles.itemContainer}>
				<Image
				  source= {{uri: item.image}} 
					style={styles.image}
				/>

			</Pressable>
		)}
		numColumns={2}
		key={2}
		keyExtractor={(item)=>item.id}

		/>
	);
}
const styles = StyleSheet.create({
  list: {
    paddingBottom: 20,
  },

  itemContainer: {
    width: '50%',
    padding: 8,
    marginBottom: 10,
  },

  image: {
    width: '100%',
    aspectRatio: 1,
    resizeMode: 'contain',
    backgroundColor: '#f5f5f5',
  },

  name: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 8,
  },

  price: {
    fontSize: 15,
    color: '#555',
    marginTop: 4,
  },
});
export default ProductScreen;
