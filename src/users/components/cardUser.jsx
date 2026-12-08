import { Pressable, StyleSheet, Text, View } from "react-native";

export default function CardUser({ id, name, email, phone, role, FunctionDelete, FunctionEdit }) {

    const editUser = () => {
        FunctionEdit({ id, name, email, phone, role });
    };

    return (
        <View style={styles.card}>
            <View style={styles.topHeader}>
                <Text style={styles.titulo} numberOfLines={1}>
                    {name || "—"}
                </Text>
                <View style={styles.roleBadge}>
                    <Text style={styles.roleBadgeText}>{role || "usuario"}</Text>
                </View>
            </View>

            <View style={styles.datosBox}>
                <View style={styles.filaDato}>
                    <Text style={styles.etiqueta}>Correo:</Text>
                    <Text style={styles.valor} numberOfLines={1}>
                        {email || "—"}
                    </Text>
                </View>

                <View style={styles.filaDato}>
                    <Text style={styles.etiqueta}>Teléfono:</Text>
                    <Text style={styles.valor}>{phone || "—"}</Text>
                </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.acciones}>
                {FunctionEdit && (
                    <Pressable
                        onPress={editUser}
                        style={({ pressed }) => [
                            styles.btnEdit,
                            pressed && styles.btnPressed,
                        ]}
                    >
                        <Text style={styles.textBtnEdit}>Editar</Text>
                    </Pressable>
                )}

                {FunctionDelete && (
                    <Pressable
                        onPress={() => FunctionDelete(id)}
                        style={({ pressed }) => [
                            styles.btnDelete,
                            pressed && styles.btnPressed,
                        ]}
                    >
                        <Text style={styles.textBtnDelete}>Eliminar</Text>
                    </Pressable>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#FFFDF9",
        borderRadius: 16,
        padding: 15,
        borderWidth: 1,
        borderColor: "#DCD2C3",
        borderLeftWidth: 5,
        borderLeftColor: "#4A7C59",
        elevation: 2,
        shadowColor: "#231F1D",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 5,
    },
    topHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 10,
        paddingBottom: 8,
        marginBottom: 8,
        borderBottomWidth: 1,
        borderBottomColor: "#F1EBE1",
    },
    titulo: {
        flex: 1,
        fontSize: 17,
        fontWeight: "700",
        color: "#231F1D",
    },
    roleBadge: {
        backgroundColor: "#E8F0EA",
        borderWidth: 1,
        borderColor: "#B8D0BF",
        paddingHorizontal: 10,
        paddingVertical: 3,
        borderRadius: 8,
    },
    roleBadgeText: {
        fontSize: 12,
        fontWeight: "700",
        color: "#3A6647",
    },
    datosBox: {
        gap: 6,
    },
    filaDato: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 6,
        alignItems: "baseline",
    },
    etiqueta: {
        fontSize: 14,
        fontWeight: "700",
        color: "#6E655B",
    },
    valor: {
        fontSize: 15,
        fontWeight: "500",
        color: "#231F1D",
    },
    divider: {
        height: 1,
        backgroundColor: "#EAE2D5",
        marginVertical: 12,
    },
    acciones: {
        flexDirection: "row",
        gap: 10,
    },
    btnEdit: {
        flex: 1,
        height: 38,
        borderRadius: 10,
        backgroundColor: "#4A7C59",
        justifyContent: "center",
        alignItems: "center",
    },
    textBtnEdit: {
        color: "#FFFDF9",
        fontSize: 14,
        fontWeight: "700",
    },
    btnDelete: {
        flex: 1,
        height: 38,
        borderRadius: 10,
        backgroundColor: "#FDF0EB",
        borderWidth: 1,
        borderColor: "#C85A32",
        justifyContent: "center",
        alignItems: "center",
    },
    textBtnDelete: {
        color: "#C85A32",
        fontSize: 14,
        fontWeight: "700",
    },
    btnPressed: {
        opacity: 0.84,
        transform: [{ scale: 0.99 }],
    },
});