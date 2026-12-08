import axios from "axios";
import { useEffect, useState } from "react";
import { FlatList, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import CardCategory from "./components/cardCategory";

export default function CategoryModule() {
    // Url base de la API
    const urlApi = process.env.EXPO_PUBLIC_URL_API;

    // Registros que vienen de la API
    const [dataList, setDataList] = useState([]);

    // Abrir o cerrar el modal
    const [isVisible, setIsVisible] = useState(false);

    // null = creando, con id = editando
    const [editId, setEditId] = useState(null);

    // Datos del formulario
    const [Name, setName] = useState("");
    const [Description, setDescription] = useState("");
    const [Image, setImage] = useState("");

    // Listar
    const FunctionsDataList = async () => {
        try {
            const response = await axios.get(urlApi + "/categories");
            setDataList(response.data.data || []);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        FunctionsDataList();
    }, []);

    // Eliminar
    const FunctionDelete = async (id) => {
        try {
            const response = await axios.delete(urlApi + "/categories/" + id);
            if (response.data.success) {
                FunctionsDataList();
            }
        } catch (error) {
            console.error(error);
        }
    };

    // Abrir el modal con los datos para editar
    const FunctionEdit = (category) => {
        setEditId(category._id || category.id);
        setName(category.name || "");
        setDescription(category.description || "");
        setImage(category.image || "");
        setIsVisible(true);
    };

    // Abrir el modal vacío para crear
    const openNew = () => {
        setEditId(null);
        setName("");
        setDescription("");
        setImage("");
        setIsVisible(true);
    };

    // Guardar: crea o actualiza según editId
    const saveData = async () => {
        try {
            const body = { name: Name, description: Description, image: Image };
            let response;

            if (editId) {
                response = await axios.put(urlApi + "/categories/" + editId, body);
            } else {
                response = await axios.post(urlApi + "/categories", body);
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
                    <Text style={styles.topTitle}>Categorías</Text>
                    <Text style={styles.topSubtitle}>
                        {dataList.length} {dataList.length === 1 ? "disponible" : "disponibles"}
                    </Text>
                </View>
            </View>

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.cardList}>
                    {dataList.length === 0 ? (
                        <View style={styles.emptyCard}>
                            <Text style={styles.emptyTitle}>No hay categorías todavía</Text>
                            <Text style={styles.emptySub}>
                                Toca + Nuevo para agregar la primera categoría
                            </Text>
                        </View>
                    ) : (
                        <FlatList
                            data={dataList}
                            scrollEnabled={false}
                            keyExtractor={(item, index) => item._id || item.id || String(index)}
                            contentContainerStyle={styles.listGap}
                            renderItem={({ item }) => (
                                <CardCategory
                                    id={item._id || item.id}
                                    name={item.name}
                                    description={item.description}
                                    image={item.image}
                                    FunctionDelete={FunctionDelete}
                                    FunctionEdit={() => FunctionEdit(item)}
                                />
                            )}
                        />
                    )}
                </View>
            </ScrollView>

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
            <Modal visible={isVisible} animationType="slide" onRequestClose={() => setIsVisible(false)}>
                <View style={styles.modalScreen}>
                    <View style={styles.headerModal}>
                        <View>
                            <Text style={styles.TextheaderModal}>
                                {editId ? "Editar Categoría" : "Nueva Categoría"}
                            </Text>
                            <Text style={styles.subHeaderModal}>
                                Completa los datos de la categoría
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

                    <View style={styles.bodyModal}>
                        <View style={styles.formCard}>
                            <Text style={styles.label}>Nombre</Text>
                            <TextInput
                                style={styles.textInputs}
                                value={Name}
                                onChangeText={setName}
                                placeholder="Ej. Comida rápida"
                                placeholderTextColor="#9A9084"
                            />

                            <Text style={styles.label}>Descripción</Text>
                            <TextInput
                                style={styles.textInputs}
                                value={Description}
                                onChangeText={setDescription}
                                placeholder="Descripción de la categoría"
                                placeholderTextColor="#9A9084"
                            />

                            <Text style={styles.label}>Imagen</Text>
                            <TextInput
                                style={styles.textInputs}
                                value={Image}
                                onChangeText={setImage}
                                placeholder="URL de la imagen"
                                placeholderTextColor="#9A9084"
                            />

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
                    </View>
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
    scrollContent: {
        paddingBottom: 96,
    },
    cardList: {
        padding: 16,
    },
    listGap: {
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
    bodyModal: {
        flex: 1,
        padding: 18,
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
    label: {
        fontSize: 14,
        fontWeight: "700",
        color: "#231F1D",
        marginTop: 12,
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
    btnSaveData: {
        marginTop: 24,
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
    btnPressed: {
        opacity: 0.85,
        transform: [{ scale: 0.99 }],
    },
});