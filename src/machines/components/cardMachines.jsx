import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function CardCategory({ id, name, description, image, FunctionDelete, FunctionEdit }) {

    // Mandamos los datos de la categoría al padre para llenar el formulario
    const editCategory = () => {
        FunctionEdit({ id, name, description, image })
    }

    return (
        <View style={styles.card}>
            <View style={styles.topRow}>
                <Image
                    style={styles.img}
                    source={{ uri: image }}
                />

                <View style={styles.infoBox}>
                    <View style={styles.badge}>
                        <Text style={styles.badgeText}>CATEGORÍA</Text>
                    </View>
                    <Text style={styles.title}>{name}</Text>
                    <Text style={styles.label}>Descripción</Text>
                    <Text style={styles.description}>{description}</Text>
                </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.actionsRow}>
                <Pressable onPress={editCategory} style={styles.btnEditBox}>
                    <Text style={styles.btnEdit}>Editar</Text>
                </Pressable>

                <Pressable onPress={() => FunctionDelete(id)} style={styles.btnDeleteBox}>
                    <Text style={styles.btnDelete}>Eliminar</Text>
                </Pressable>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#FFFDF9",
        borderRadius: 16,
        padding: 14,
        borderWidth: 1,
        borderColor: "#D8CFC2",
        borderLeftWidth: 5,
        borderLeftColor: "#4A7C59",
    },
    topRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 14,
    },
    img: {
        height: 72,
        width: 72,
        borderRadius: 14,
        backgroundColor: "#EDE6DB",
        borderWidth: 1,
        borderColor: "#C8BFA8",
    },
    infoBox: {
        flex: 1,
        gap: 3,
    },
    badge: {
        alignSelf: "flex-start",
        backgroundColor: "#EDE6DB",
        borderRadius: 6,
        paddingHorizontal: 8,
        paddingVertical: 2,
    },
    badgeText: {
        fontSize: 11,
        fontWeight: "700",
        color: "#4A7C59",
        letterSpacing: 0.5,
    },
    title: {
        fontSize: 18,
        fontWeight: "700",
        color: "#2C2825",
    },
    label: {
        fontSize: 12,
        fontWeight: "600",
        color: "#6E655B",
        textTransform: "uppercase",
        letterSpacing: 0.4,
        marginTop: 2,
    },
    description: {
        fontSize: 14,
        color: "#4A433B",
        lineHeight: 19,
    },
    divider: {
        height: 1,
        backgroundColor: "#ECE4D8",
        marginVertical: 12,
    },
    actionsRow: {
        flexDirection: "row",
        justifyContent: "flex-end",
        gap: 10,
    },
    btnEditBox: {
        backgroundColor: "#4A7C59",
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 10,
    },
    btnEdit: {
        color: "#FFFDF9",
        fontSize: 13,
        fontWeight: "700",
    },
    btnDeleteBox: {
        backgroundColor: "#FDF0EB",
        borderWidth: 1,
        borderColor: "#C85A32",
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 10,
    },
    btnDelete: {
        color: "#C85A32",
        fontSize: 13,
        fontWeight: "700",
    },
})