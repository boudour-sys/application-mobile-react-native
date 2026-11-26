import { StatusBar } from "expo-status-bar";
import { StyleSheet, View } from "react-native";
import Navigation from "./src/navigation";
import { Provider } from 'react-redux'; // Fournisseur Redux
import store from './src/store'; // Importation du store Redux
export default function App() {
	return (
		<Provider store={store}>
			<View style={styles.container}>
				<Navigation/>
			</View>
		</Provider>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#fff",
		//alignItems: "center",
		justifyContent: "center",
	},
	image: {
		width: "100%",
		aspectRatio: 1,
	},
	itemContainer: {
		width: "50%",
		padding:1,
	}
});
