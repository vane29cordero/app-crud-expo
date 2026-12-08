import axios from "axios";
import { useEffect, useState } from "react";
import { Alert, FlatList, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import CardUser from "./components/cardUser";

// Solo "cliente" está confirmado en tu Swagger. Si tu enum tiene más valores, agrégalos aquí.
const ROLES = ["cliente", "admin"];

export default function UsersModule() {

    const urlApi = process.env.EXPO_PUBLIC_URL_API;

    const [dataList, setDataList] = useState([]);
    const [isVisible, setIsVisible] = useState(false);
    const [editId, setEditId] = useState(null);

    // Datos del formulario
    const [Name, setName] = useState("");
    const [Email, setEmail] = useState("");
    const [Phone, setPhone] = useState("");
    const [Password, setPassword] = useState("");
    const [Role, setRole] = useState(ROLES[0]);

    const FunctionsDataList = async () => {
        try {
            const response = await axios.get(urlApi + "/users");
            setDataList(response.data.data || []);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        FunctionsDataList();
    }, []);

    const FunctionDelete = async (id) => {
        try {
            const response = await axios.delete(urlApi + "/users/" + id);
            if (response.data.success) {
                FunctionsDataList();
            }
        } catch (error) {
            console.error(error);
        }
    };

    const FunctionEdit = (user) => {
        setEditId(user._id ?? user.id);
        setName(user.name || "");
        setEmail(user.email || "");
        setPhone(user.phone || "");
        setPassword("");
        setRole(user.role || ROLES[0]);
        setIsVisible(true);
    };

    const openNew = () => {
        setEditId(null);
        setName("");
        setEmail("");
        setPhone("");
        setPassword("");
        setRole(ROLES[0]);
        setIsVisible(true);
    };

    const saveData = async () => {
        // Validación antes de enviar
        if (!Name.trim() || !Email.trim() || !Phone.trim()) {
            Alert.alert("Faltan datos", "Nombre, correo y teléfono son obligatorios");
            return;
        }
        if (!editId && !Password.trim()) {
            Alert.alert("Faltan datos", "La contraseña es obligatoria");
            return;
        }

        try {
            const body = {
                name: Name.trim(),
                email: Email.trim(),
                phone: Phone.trim(),
                role: Role,
            };

            // Al crear siempre se envía; al editar solo si escribiste una nueva
            if (!editId || Password.trim()) {
                body.password = Password;
            }

            let response;

            if (editId) {
                response = await axios.put(urlApi + "/users/" + editId, body);
            } else {
                response = await axios.post(urlApi + "/users", body);
            }

            if (response.data.success) {
                FunctionsDataList();
                setIsVisible(false);
            }
        } catch (error) {
            const serverData = error.response?.data;
            console.log("Status:", error.response?.status);
            console.log("Respuesta del servidor:", JSON.stringify(serverData, null, 2));
            console.log("Método:", editId ? "PUT" : "POST", "| editId:", editId);

            Alert.alert(
                "Error al guardar",
                serverData?.message || serverData?.error || "El servidor rechazó los datos"
            );
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.topBar}>
                <View>
                    <Text style={styles.topTitle}>Usuarios</Text>
                    <Text style={styles.topSubtitle}>
                        {dataList.length} {dataList.length === 1 ? "registrado" : "registrados"}
                    </Text>
                </View>
            </View>

            <Pressable
                onPress={openNew}
                style={({ pressed }) => [
                    styles.btnOpenModal,
                    pressed && styles.btnPressed,
                ]}
            >
                <Text style={styles.textBtnOpenModal}>+ Nuevo</Text>
            </Pressable>

            <FlatList
                data={dataList}
                keyExtractor={(item, index) => item._id || item.id || String(index)}
                contentContainerStyle={styles.cardList}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <View style={styles.emptyCard}>
                        <Text style={styles.emptyTitle}>No hay usuarios todavía</Text>
                        <Text style={styles.emptySub}>
                            Toca + Nuevo para agregar el primer usuario
                        </Text>
                    </View>
                }
                renderItem={({ item }) => (
                    <CardUser
                        id={item._id}
                        name={item.name}
                        email={item.email}
                        phone={item.phone}
                        role={item.role}
                        FunctionDelete={FunctionDelete}
                        FunctionEdit={FunctionEdit}
                    />
                )}
            />

            <Modal
                visible={isVisible}
                animationType="slide"
                onRequestClose={() => setIsVisible(false)}
            >
                <View style={styles.modalScreen}>
                    <View style={styles.headerModal}>
                        <View>
                            <Text style={styles.TextheaderModal}>
                                {editId ? "Editar Usuario" : "Nuevo Usuario"}
                            </Text>
                            <Text style={styles.subHeaderModal}>
                                Completa los datos de acceso y perfil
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
                                placeholder="Nombre del usuario"
                                placeholderTextColor="#9A9084"
                            />

                            <Text style={styles.label}>Correo</Text>
                            <TextInput
                                style={styles.textInputs}
                                value={Email}
                                onChangeText={setEmail}
                                placeholder="Correo del usuario"
                                placeholderTextColor="#9A9084"
                                keyboardType="email-address"
                                autoCapitalize="none"
                            />

                            <Text style={styles.label}>Teléfono</Text>
                            <TextInput
                                style={styles.textInputs}
                                value={Phone}
                                onChangeText={setPhone}
                                placeholder="Teléfono del usuario"
                                placeholderTextColor="#9A9084"
                                keyboardType="phone-pad"
                            />

                            <Text style={styles.label}>
                                {editId ? "Nueva contraseña (opcional)" : "Contraseña"}
                            </Text>
                            <TextInput
                                style={styles.textInputs}
                                value={Password}
                                onChangeText={setPassword}
                                placeholder="Contraseña"
                                placeholderTextColor="#9A9084"
                                secureTextEntry
                                autoCapitalize="none"
                            />

                            <Text style={styles.label}>Rol</Text>
                            <View style={styles.rolesRow}>
                                {ROLES.map((r) => (
                                    <Pressable
                                        key={r}
                                        onPress={() => setRole(r)}
                                        style={({ pressed }) => [
                                            styles.roleBtn,
                                            Role === r && styles.roleBtnActive,
                                            pressed && styles.btnPressed,
                                        ]}
                                    >
                                        <Text
                                            style={[
                                                styles.roleText,
                                                Role === r && styles.roleTextActive,
                                            ]}
                                        >
                                            {r}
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
    // Fondo general cálido y limpio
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
    cardList: {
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
    // Botón flotante en terracota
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
    // Pantalla del modal en tono arena/beige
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
    // Selector de roles con acento verde
    rolesRow: {
        flexDirection: "row",
        gap: 10,
        marginTop: 4,
    },
    roleBtn: {
        borderWidth: 1,
        borderColor: "#CFC5B4",
        backgroundColor: "#F8F4EC",
        borderRadius: 10,
        paddingVertical: 10,
        paddingHorizontal: 20,
    },
    roleBtnActive: {
        backgroundColor: "#4A7C59",
        borderColor: "#4A7C59",
    },
    roleText: {
        color: "#231F1D",
        fontSize: 15,
        fontWeight: "600",
    },
    roleTextActive: {
        color: "#FFFDF9",
        fontWeight: "700",
    },
    // Botón principal de guardar/actualizar en verde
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
    btnPressed: {
        opacity: 0.85,
        transform: [{ scale: 0.99 }],
    },
});