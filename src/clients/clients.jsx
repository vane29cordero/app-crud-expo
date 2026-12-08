import { useState } from "react";
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

export default function ClientsModule({ visible = true, onClose }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");

    const handleSave = () => {
        // Aquí puedes conectar tu petición axios a EXPO_PUBLIC_URL_API + "/clients"
        console.log({ name, email, phone });
        setName("");
        setEmail("");
        setPhone("");
        if (onClose) onClose();
    };

    return (
        <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
            <View style={styles.container}>
                <View style={styles.header}>
                    <View>
                        <Text style={styles.eyebrow}>MÓDULO DE CLIENTES</Text>
                        <Text style={styles.title}>Gestión de clientes</Text>
                    </View>

                    {onClose ? (
                        <Pressable
                            onPress={onClose}
                            style={({ pressed }) => [
                                styles.btnClose,
                                pressed && styles.btnPressed,
                            ]}
                        >
                            <Text style={styles.btnCloseText}>✕</Text>
                        </Pressable>
                    ) : null}
                </View>

                <ScrollView
                    contentContainerStyle={styles.content}
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>Registrar cliente</Text>
                        <Text style={styles.cardSubtitle}>
                            Completa los datos básicos del cliente
                        </Text>

                        <Text style={styles.label}>Nombre</Text>
                        <TextInput
                            style={styles.input}
                            value={name}
                            onChangeText={setName}
                            placeholder="Nombre completo"
                            placeholderTextColor="#9A9084"
                        />

                        <Text style={styles.label}>Correo</Text>
                        <TextInput
                            style={styles.input}
                            value={email}
                            onChangeText={setEmail}
                            placeholder="correo@ejemplo.com"
                            placeholderTextColor="#9A9084"
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />

                        <Text style={styles.label}>Teléfono</Text>
                        <TextInput
                            style={styles.input}
                            value={phone}
                            onChangeText={setPhone}
                            placeholder="Número de teléfono"
                            placeholderTextColor="#9A9084"
                            keyboardType="phone-pad"
                        />

                        <View style={styles.actionsRow}>
                            <Pressable
                                onPress={handleSave}
                                style={({ pressed }) => [
                                    styles.btnSave,
                                    pressed && styles.btnPressed,
                                ]}
                            >
                                <Text style={styles.btnSaveText}>GUARDAR CLIENTE</Text>
                            </Pressable>

                            {onClose ? (
                                <Pressable
                                    onPress={onClose}
                                    style={({ pressed }) => [
                                        styles.btnCancel,
                                        pressed && styles.btnPressed,
                                    ]}
                                >
                                    <Text style={styles.btnCancelText}>Cancelar</Text>
                                </Pressable>
                            ) : null}
                        </View>
                    </View>
                </ScrollView>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#EDE6DB",
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingVertical: 14,
        backgroundColor: "#F6F1E9",
        borderBottomWidth: 1,
        borderBottomColor: "#DCD2C3",
    },
    eyebrow: {
        fontSize: 11,
        fontWeight: "700",
        letterSpacing: 0.8,
        color: "#4A7C59",
    },
    title: {
        fontSize: 22,
        fontWeight: "700",
        color: "#231F1D",
        marginTop: 2,
    },
    btnClose: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: "#E5DDD0",
        borderWidth: 1,
        borderColor: "#D4C9B8",
        justifyContent: "center",
        alignItems: "center",
    },
    btnCloseText: {
        fontSize: 16,
        fontWeight: "700",
        color: "#231F1D",
    },
    content: {
        padding: 18,
    },
    card: {
        backgroundColor: "#FFFDF9",
        borderRadius: 18,
        padding: 18,
        borderWidth: 1,
        borderColor: "#DCD2C3",
        borderLeftWidth: 5,
        borderLeftColor: "#4A7C59",
        elevation: 2,
        shadowColor: "#231F1D",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: "#231F1D",
    },
    cardSubtitle: {
        fontSize: 13,
        color: "#6E655B",
        marginTop: 2,
        marginBottom: 4,
    },
    label: {
        fontSize: 14,
        fontWeight: "700",
        color: "#231F1D",
        marginTop: 14,
        marginBottom: 6,
    },
    input: {
        borderWidth: 1,
        borderColor: "#CFC5B4",
        backgroundColor: "#F8F4EC",
        color: "#231F1D",
        height: 48,
        borderRadius: 12,
        paddingHorizontal: 14,
        fontSize: 15,
    },
    actionsRow: {
        marginTop: 24,
        gap: 10,
    },
    btnSave: {
        backgroundColor: "#4A7C59",
        height: 48,
        borderRadius: 12,
        justifyContent: "center",
        alignItems: "center",
        elevation: 2,
        shadowColor: "#231F1D",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
    },
    btnSaveText: {
        color: "#FFFDF9",
        fontSize: 14,
        fontWeight: "700",
        letterSpacing: 0.6,
    },
    btnCancel: {
        backgroundColor: "#FDF0EB",
        borderWidth: 1,
        borderColor: "#C85A32",
        height: 46,
        borderRadius: 12,
        justifyContent: "center",
        alignItems: "center",
    },
    btnCancelText: {
        color: "#C85A32",
        fontSize: 14,
        fontWeight: "700",
    },
    btnPressed: {
        opacity: 0.85,
        transform: [{ scale: 0.99 }],
    },
});