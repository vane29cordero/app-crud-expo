import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function CardProduct({
    id,
    name,
    description,
    price,
    image,
    available,
    country,
    category,
    FunctionDelete,
    FunctionEdit,
}) {
    // Enviamos los datos del producto al padre para llenar el formulario
    // country y category llegan como objetos, por eso se guarda el _id de cada uno
    const editProduct = () => {
        FunctionEdit({
            id,
            name,
            description,
            price,
            image,
            available,
            country: country?._id,
            category: category?._id,
        });
    };

    const estaDisponible = Boolean(available);

    return (
        <View style={styles.card}>
            <View style={styles.topRow}>
                {image ? (
                    <Image
                        style={styles.img}
                        source={{ uri: image }}
                        resizeMode="cover"
                    />
                ) : (
                    <View style={styles.imgPlaceholder}>
                        <Text style={styles.imgPlaceholderText}>Sin img</Text>
                    </View>
                )}

                <View style={styles.infoBox}>
                    <View style={styles.headerInfo}>
                        <Text style={styles.titulo} numberOfLines={2}>
                            {name || "—"}
                        </Text>
                        <View
                            style={[
                                styles.badge,
                                estaDisponible ? styles.badgeOk : styles.badgeOff,
                            ]}
                        >
                            <Text
                                style={[
                                    styles.badgeText,
                                    estaDisponible ? styles.badgeTextOk : styles.badgeTextOff,
                                ]}
                            >
                                {estaDisponible ? "Disponible" : "Agotado"}
                            </Text>
                        </View>
                    </View>

                    {description ? (
                        <Text style={styles.descripcion} numberOfLines={2}>
                            {description}
                        </Text>
                    ) : null}

                    <Text style={styles.precio}>
                        Precio: {price !== undefined && price !== null && price !== "" ? `$${price}` : "—"}
                    </Text>

                    <View style={styles.metaRow}>
                        <Text style={styles.metaTexto}>
                            País: <Text style={styles.metaValor}>{country?.name || "—"}</Text>
                        </Text>
                        <Text style={styles.metaTexto}>
                            Categoría: <Text style={styles.metaValor}>{category?.name || "—"}</Text>
                        </Text>
                    </View>
                </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.acciones}>
                {FunctionEdit && (
                    <Pressable
                        onPress={editProduct}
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
    topRow: {
        flexDirection: "row",
        gap: 14,
        alignItems: "flex-start",
    },
    img: {
        height: 82,
        width: 82,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: "#DCD2C3",
        backgroundColor: "#F6F1E9",
    },
    imgPlaceholder: {
        height: 82,
        width: 82,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: "#DCD2C3",
        backgroundColor: "#EDE6DB",
        justifyContent: "center",
        alignItems: "center",
    },
    imgPlaceholderText: {
        fontSize: 12,
        fontWeight: "600",
        color: "#6E655B",
    },
    infoBox: {
        flex: 1,
        gap: 5,
    },
    headerInfo: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
        gap: 8,
    },
    titulo: {
        flex: 1,
        fontSize: 16,
        fontWeight: "700",
        color: "#231F1D",
    },
    badge: {
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 8,
        borderWidth: 1,
    },
    badgeOk: {
        backgroundColor: "#E8F0EA",
        borderColor: "#B8D0BF",
    },
    badgeOff: {
        backgroundColor: "#FBECE7",
        borderColor: "#E8B8A7",
    },
    badgeText: {
        fontSize: 11,
        fontWeight: "700",
    },
    badgeTextOk: {
        color: "#3A6647",
    },
    badgeTextOff: {
        color: "#C85A32",
    },
    descripcion: {
        fontSize: 13,
        color: "#6E655B",
        lineHeight: 18,
    },
    precio: {
        fontSize: 15,
        fontWeight: "700",
        color: "#4A7C59",
        marginTop: 2,
    },
    metaRow: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 10,
        marginTop: 2,
    },
    metaTexto: {
        fontSize: 12,
        color: "#6E655B",
        fontWeight: "600",
    },
    metaValor: {
        color: "#231F1D",
        fontWeight: "600",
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