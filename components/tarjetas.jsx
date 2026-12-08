import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function Tarjeta({ datos = [], onEdit, onDelete }) {
    return (
        <View style={styles.card}>
            <View style={styles.datosBox}>
                {datos.map(([etiqueta, valor], index) => {
                    const esPrincipal = index === 0;
                    const tieneMasFilas = datos.length > 1 && index === 0;

                    return (
                        <View
                            key={`${etiqueta}-${index}`}
                            style={[
                                styles.filaDato,
                                tieneMasFilas && styles.filaPrincipal,
                            ]}
                        >
                            <Text style={styles.etiqueta}>{etiqueta}:</Text>
                            <Text
                                style={[
                                    styles.valor,
                                    esPrincipal && styles.valorPrincipal,
                                ]}
                            >
                                {valor || '—'}
                            </Text>
                        </View>
                    );
                })}
            </View>

            <View style={styles.divider} />

            <View style={styles.acciones}>
                {onEdit && (
                    <Pressable
                        style={({ pressed }) => [
                            styles.btnEditar,
                            pressed && styles.btnPresionado,
                        ]}
                        onPress={onEdit}
                    >
                        <Text style={styles.textoEditar}>Editar</Text>
                    </Pressable>
                )}

                {onDelete && (
                    <Pressable
                        style={({ pressed }) => [
                            styles.btnEliminar,
                            pressed && styles.btnPresionado,
                        ]}
                        onPress={onDelete}
                    >
                        <Text style={styles.textoEliminar}>Eliminar</Text>
                    </Pressable>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFDF9',
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: '#D8CFC2',
        borderLeftWidth: 5,
        borderLeftColor: '#4A7C59',
        elevation: 2,
        shadowColor: '#2C2825',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 5,
    },
    datosBox: {
        gap: 7,
    },
    filaDato: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 6,
        alignItems: 'baseline',
    },
    filaPrincipal: {
        paddingBottom: 8,
        marginBottom: 2,
        borderBottomWidth: 1,
        borderBottomColor: '#F1EBE1',
    },
    etiqueta: {
        fontSize: 14,
        fontWeight: '700',
        color: '#665D53',
    },
    valor: {
        fontSize: 15,
        fontWeight: '500',
        color: '#2C2825',
    },
    valorPrincipal: {
        fontSize: 17,
        fontWeight: '700',
        color: '#231F1D',
    },
    divider: {
        height: 1,
        backgroundColor: '#EAE2D5',
        marginVertical: 12,
    },
    acciones: {
        flexDirection: 'row',
        gap: 10,
    },
    btnEditar: {
        flex: 1,
        height: 40,
        borderRadius: 10,
        backgroundColor: '#4A7C59',
        justifyContent: 'center',
        alignItems: 'center',
    },
    textoEditar: {
        color: '#FFFDF9',
        fontSize: 14,
        fontWeight: '700',
        letterSpacing: 0.3,
    },
    btnEliminar: {
        flex: 1,
        height: 40,
        borderRadius: 10,
        backgroundColor: '#FDF0EB',
        borderWidth: 1,
        borderColor: '#C85A32',
        justifyContent: 'center',
        alignItems: 'center',
    },
    textoEliminar: {
        color: '#C85A32',
        fontSize: 14,
        fontWeight: '700',
        letterSpacing: 0.3,
    },
    btnPresionado: {
        opacity: 0.82,
        transform: [{ scale: 0.99 }],
    },
});