import axios from "axios";
import { useEffect, useState } from "react";
import { FlatList, Modal, Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from "react-native";
import CardProduct from "../products/components/cardProducts";

export default function ProductsModule() {

    // Url base de la API
    const urlApi = process.env.EXPO_PUBLIC_URL_API;

    // Registros que vienen de la API
    const [dataList, setDataList] = useState([]);

    // Listas para escoger el pais y la categoria en el formulario
    const [countries, setCountries] = useState([]);
    const [categories, setCategories] = useState([]);

    // Abrir o cerrar el modal
    const [isVisible, setIsVisible] = useState(false);

    // null = creando un producto nuevo, con id = editando ese producto
    const [editId, setEditId] = useState(null);

    // Datos del formulario
    const [Name, setName] = useState("");
    const [Description, setDescription] = useState("");
    const [Price, setPrice] = useState("");
    const [Image, setImage] = useState("");
    const [Available, setAvailable] = useState(true);
    const [Country, setCountry] = useState("");     // aqui va el _id del pais
    const [Category, setCategory] = useState("");   // aqui va el _id de la categoria

    // Listar productos
    const FunctionsDataList = async () => {
        try {
            const response = await axios.get(urlApi + "/products");
            setDataList(response.data.data || []);
        } catch (error) {
            console.error(error);
        }
    };

    // Listar paises y categorias para el formulario
    const FunctionsOptionsList = async () => {
        try {
            const resCountries = await axios.get(urlApi + "/countries");
            setCountries(resCountries.data.data || []);
            const resCategories = await axios.get(urlApi + "/categories");
            setCategories(resCategories.data.data || []);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        FunctionsDataList();
        FunctionsOptionsList();
    }, []);

    // Eliminar
    const FunctionDelete = async (id) => {
        try {
            const response = await axios.delete(urlApi + "/products/" + id);
            if (response.data.success) {
                FunctionsDataList();
            }
        } catch (error) {
            console.error(error);
        }
    };

    // Editar: llena el formulario con los datos del producto y abre el modal
    const FunctionEdit = (product) => {
        setEditId(product.id);
        setName(product.name || "");
        setDescription(product.description || "");
        setPrice(product.price !== undefined && product.price !== null ? String(product.price) : "");
        setImage(product.image || "");
        setAvailable(Boolean(product.available));
        setCountry(product.country || "");
        setCategory(product.category || "");
        setIsVisible(true);
    };

    // Crear: limpia el formulario y abre el modal
    const openNew = () => {
        setEditId(null);
        setName("");
        setDescription("");
        setPrice("");
        setImage("");
        setAvailable(true);
        setCountry("");
        setCategory("");
        setIsVisible(true);
    };

    // Guardar: crea o actualiza segun editId
    const saveData = async () => {
        try {
            const body = {
                name: Name,
                description: Description,
                price: Number(Price),   // la API espera un numero, no texto
                image: Image,
                available: Available,
                country: Country,
                category: Category,
            };
            let response;

            if (editId) {
                response = await axios.put(urlApi + "/products/" + editId, body);
            } else {
                response = await axios.post(urlApi + "/products", body);
            }

            if (response.data.success) {
                FunctionsDataList();
            }
            setIsVisible(false);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.topBar}>
                <View>
                    <Text style={styles.topTitle}>Productos</Text>
                    <Text style={styles.topSubtitle}>
                        {dataList.length} {dataList.length === 1 ? "registrado" : "registrados"}
                    </Text>
                </View>
            </View>

            <FlatList
                data={dataList}
                keyExtractor={(item, index) => item._id || item.id || String(index)}
                contentContainerStyle={styles.cardCliet}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <View style={styles.emptyCard}>
                        <Text style={styles.emptyTitle}>No hay productos todavía</Text>
                        <Text style={styles.emptySub}>
                            Toca + Nuevo para agregar el primer producto
                        </Text>
                    </View>
                }
                renderItem={({ item }) => (
                    <CardProduct
                        id={item._id}
                        name={item.name}
                        description={item.description}
                        price={item.price}
                        image={item.image}
                        available={item.available}
                        country={item.country}
                        category={item.category}
                        FunctionDelete={FunctionDelete}
                        FunctionEdit={FunctionEdit}
                    />
                )}
            />

            <Pressable
                onPress={openNew}
                style={({ pressed }) => [
                    styles.btnOpenModal,
                    pressed && styles.btnPressed,
                ]}
            >
                <Text style={styles.textBtnOpenModal}>+ Nuevo</Text>
            </Pressable>

            {/* Modal */}
            <Modal
                visible={isVisible}
                animationType="slide"
                onRequestClose={() => setIsVisible(false)}
            >
                <View style={styles.modalScreen}>
                    <View style={styles.headerModal}>
                        <View>
                            <Text style={styles.TextheaderModal}>
                                {editId ? "Editar Producto" : "Nuevo Producto"}
                            </Text>
                            <Text style={styles.subHeaderModal}>
                                Completa los datos del producto
                            </Text>
                        </View>
                        <Pressable
                            onPress={() => setIsVisible(false)}
                            style={({ pressed }) => [
                                styles.btnCloseModal,
                                pressed && styles.btnPressed,
                            ]}
                        >
                            <Text style={styles.textCloseModal}>✕</Text>
                        </Pressable>
                    </View>

                    {/* ScrollView porque el formulario es largo */}
                    <ScrollView
                        style={styles.bodyModal}
                        contentContainerStyle={styles.bodyModalContent}
                        showsVerticalScrollIndicator={false}
                    >
                        <View style={styles.formCard}>
                            <Text style={styles.label}>Nombre</Text>
                            <TextInput
                                style={styles.textInputs}
                                value={Name}
                                onChangeText={setName}
                                placeholder="Nombre del producto"
                                placeholderTextColor="#9A9084"
                            />

                            <Text style={styles.label}>Descripción</Text>
                            <TextInput
                                style={styles.textInputs}
                                value={Description}
                                onChangeText={setDescription}
                                placeholder="Descripción del producto"
                                placeholderTextColor="#9A9084"
                            />

                            <Text style={styles.label}>Precio</Text>
                            <TextInput
                                style={styles.textInputs}
                                value={Price}
                                onChangeText={setPrice}
                                placeholder="Precio del producto"
                                placeholderTextColor="#9A9084"
                                keyboardType="numeric"
                            />

                            <Text style={styles.label}>Imagen</Text>
                            <TextInput
                                style={styles.textInputs}
                                value={Image}
                                onChangeText={setImage}
                                placeholder="URL de la imagen"
                                placeholderTextColor="#9A9084"
                            />

                            <View style={styles.switchBox}>
                                <Text style={styles.switchLabel}>Disponible</Text>
                                <Switch
                                    value={Available}
                                    onValueChange={setAvailable}
                                    trackColor={{ false: "#D8CFC2", true: "#9BC2A6" }}
                                    thumbColor={Available ? "#4A7C59" : "#FFFDF9"}
                                />
                            </View>

                            {/* Opciones de pais: se marca la que coincide con el _id guardado */}
                            <Text style={styles.label}>País</Text>
                            <View style={styles.options}>
                                {countries.map((c) => (
                                    <Pressable
                                        key={c._id}
                                        onPress={() => setCountry(c._id)}
                                        style={({ pressed }) => [
                                            styles.option,
                                            Country === c._id && styles.optionSelected,
                                            pressed && styles.btnPressed,
                                        ]}
                                    >
                                        <Text
                                            style={[
                                                styles.optionText,
                                                Country === c._id && styles.optionTextSelected,
                                            ]}
                                        >
                                            {c.name}
                                        </Text>
                                    </Pressable>
                                ))}
                            </View>

                            {/* Opciones de categoria */}
                            <Text style={styles.label}>Categoría</Text>
                            <View style={styles.options}>
                                {categories.map((c) => (
                                    <Pressable
                                        key={c._id}
                                        onPress={() => setCategory(c._id)}
                                        style={({ pressed }) => [
                                            styles.option,
                                            Category === c._id && styles.optionSelected,
                                            pressed && styles.btnPressed,
                                        ]}
                                    >
                                        <Text
                                            style={[
                                                styles.optionText,
                                                Category === c._id && styles.optionTextSelected,
                                            ]}
                                        >
                                            {c.name}
                                        </Text>
                                    </Pressable>
                                ))}
                            </View>

                            <Pressable
                                onPress={saveData}
                                style={({ pressed }) => [
                                    styles.btnSaveData,
                                    pressed && styles.btnPressed,
                                ]}
                            >
                                <Text style={styles.TextSaveModal}>
                                    {editId ? "ACTUALIZAR DATOS" : "GUARDAR DATOS"}
                                </Text>
                            </Pressable>
                        </View>
                    </ScrollView>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#EDE6DB",
    },
    topBar: {
        minHeight: 74,
        paddingHorizontal: 20,
        paddingVertical: 12,
        backgroundColor: "#F6F1E9",
        borderBottomWidth: 1,
        borderBottomColor: "#DCD2C3",
        justifyContent: "center",
    },
    topTitle: {
        fontSize: 22,
        fontWeight: "700",
        color: "#231F1D",
    },
    topSubtitle: {
        fontSize: 13,
        color: "#6E655B",
        marginTop: 2,
    },
    // Estilos de la lista de tarjetas
    cardCliet: {
        padding: 16,
        paddingBottom: 96,
        gap: 12,
    },
    emptyCard: {
        marginTop: 24,
        padding: 24,
        borderRadius: 16,
        backgroundColor: "#F6F1E9",
        borderWidth: 1,
        borderColor: "#DCD2C3",
        alignItems: "center",
    },
    emptyTitle: {
        fontSize: 16,
        fontWeight: "700",
        color: "#231F1D",
    },
    emptySub: {
        fontSize: 13,
        color: "#6E655B",
        marginTop: 4,
        textAlign: "center",
    },
    // Boton flotante en terracota
    btnOpenModal: {
        backgroundColor: "#C85A32",
        position: "absolute",
        bottom: 22,
        right: 20,
        zIndex: 2,
        paddingHorizontal: 20,
        borderRadius: 24,
        height: 48,
        justifyContent: "center",
        alignItems: "center",
        elevation: 4,
        shadowColor: "#231F1D",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
    },
    textBtnOpenModal: {
        fontSize: 15,
        fontWeight: "700",
        color: "#FFFDF9",
        letterSpacing: 0.4,
    },
    modalScreen: {
        flex: 1,
        backgroundColor: "#EDE6DB",
    },
    bodyModal: {
        flex: 1,
        paddingHorizontal: 18,
    },
    bodyModalContent: {
        paddingTop: 18,
        paddingBottom: 40,
    },
    formCard: {
        backgroundColor: "#FFFDF9",
        borderRadius: 18,
        padding: 20,
        borderWidth: 1,
        borderColor: "#DCD2C3",
        elevation: 2,
        shadowColor: "#231F1D",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
    },
    headerModal: {
        flexDirection: "row",
        justifyContent: "space-between",
        minHeight: 80,
        paddingHorizontal: 20,
        paddingVertical: 14,
        backgroundColor: "#F6F1E9",
        borderBottomWidth: 1,
        borderBottomColor: "#DCD2C3",
        alignItems: "center",
    },
    TextheaderModal: {
        fontSize: 21,
        fontWeight: "700",
        color: "#231F1D",
    },
    subHeaderModal: {
        fontSize: 13,
        color: "#6E655B",
        marginTop: 2,
    },
    btnCloseModal: {
        width: 38,
        height: 38,
        borderRadius: 19,
        backgroundColor: "#E5DDD0",
        borderWidth: 1,
        borderColor: "#D4C9B8",
        justifyContent: "center",
        alignItems: "center",
    },
    textCloseModal: {
        fontSize: 16,
        fontWeight: "700",
        color: "#231F1D",
    },
    label: {
        fontSize: 14,
        fontWeight: "700",
        color: "#231F1D",
        marginTop: 14,
        marginBottom: 6,
    },
    textInputs: {
        borderWidth: 1,
        borderColor: "#CFC5B4",
        backgroundColor: "#F8F4EC",
        color: "#231F1D",
        height: 48,
        borderRadius: 12,
        paddingHorizontal: 14,
        fontSize: 15,
    },
    switchBox: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 16,
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 12,
        backgroundColor: "#F8F4EC",
        borderWidth: 1,
        borderColor: "#CFC5B4",
    },
    switchLabel: {
        fontSize: 14,
        fontWeight: "700",
        color: "#231F1D",
    },
    btnSaveData: {
        marginTop: 26,
        backgroundColor: "#4A7C59",
        borderRadius: 12,
        justifyContent: "center",
        height: 50,
        alignItems: "center",
        elevation: 2,
        shadowColor: "#231F1D",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
    },
    TextSaveModal: {
        color: "#FFFDF9",
        fontSize: 15,
        fontWeight: "700",
        letterSpacing: 0.6,
    },
    // Opciones de pais y categoria
    options: {
        flexDirection: "row",
        flexWrap: "wrap",   // si no caben en una fila, pasan a la siguiente
        gap: 8,
        marginTop: 4,
    },
    option: {
        backgroundColor: "#F8F4EC",
        borderWidth: 1,
        borderColor: "#CFC5B4",
        paddingHorizontal: 14,
        paddingVertical: 9,
        borderRadius: 10,
    },
    optionSelected: {
        backgroundColor: "#4A7C59",
        borderColor: "#4A7C59",
    },
    optionText: {
        color: "#231F1D",
        fontSize: 14,
        fontWeight: "600",
    },
    optionTextSelected: {
        color: "#FFFDF9",
        fontWeight: "700",
    },
    btnPressed: {
        opacity: 0.85,
        transform: [{ scale: 0.99 }],
    },
});