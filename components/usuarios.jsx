import { useState, useEffect } from 'react';
import { Modal, View, Text, FlatList, Pressable, TextInput, Alert, Platform, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Tarjeta from './tarjetas';

const CLAVE = '@usuarios';

export default function ModalUsuarios({ visible, onClose }) {
    const [lista, setLista] = useState([]);
    const [formVisible, setFormVisible] = useState(false);
    const [editandoId, setEditandoId] = useState(null);
    const [nombre, setNombre] = useState('');
    const [correo, setCorreo] = useState('');
    const [edad, setEdad] = useState('');

    useEffect(() => {
        const cargar = async () => {
            const guardado = await AsyncStorage.getItem(CLAVE);
            if (guardado) setLista(JSON.parse(guardado));
        };
        cargar();
    }, []);

    const persistir = async (nuevaLista) => {
        setLista(nuevaLista);
        await AsyncStorage.setItem(CLAVE, JSON.stringify(nuevaLista));
    };

    const limpiarForm = () => {
        setEditandoId(null);
        setNombre('');
        setCorreo('');
        setEdad('');
    };

    const abrirNuevo = () => {
        limpiarForm();
        setFormVisible(true);
    };

    const abrirEditar = (usuario) => {
        setEditandoId(usuario.id);
        setNombre(usuario.nombre);
        setCorreo(usuario.correo);
        setEdad(usuario.edad);
        setFormVisible(true);
    };

    const guardar = async () => {
        if (!nombre.trim()) return;

        if (editandoId) {
            await persistir(
                lista.map((u) =>
                    u.id === editandoId ? { ...u, nombre, correo, edad } : u
                )
            );
        } else {
            await persistir([
                ...lista,
                { id: Date.now().toString(), nombre, correo, edad },
            ]);
        }

        limpiarForm();
        setFormVisible(false);
    };

    const eliminar = (id) => {
        const borrar = () => persistir(lista.filter((u) => u.id !== id));

        if (Platform.OS === 'web') {
            if (window.confirm('¿Seguro que quieres eliminar este usuario?')) borrar();
            return;
        }

        Alert.alert('Eliminar', '¿Seguro que quieres eliminar este usuario?', [
            { text: 'Cancelar', style: 'cancel' },
            { text: 'Eliminar', style: 'destructive', onPress: borrar },
        ]);
    };

    return (
        <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
            <View style={styles.contenedor}>
                <View style={styles.header}>
                    <View>
                        <Text style={styles.titulo}>Usuarios</Text>
                        <Text style={styles.subtitulo}>
                            {lista.length} {lista.length === 1 ? 'registrado' : 'registrados'}
                        </Text>
                    </View>
                    <Pressable style={styles.btnCerrar} onPress={onClose}>
                        <Text style={styles.textoCerrar}>✕</Text>
                    </Pressable>
                </View>

                <View style={styles.lista}>
                    <FlatList
                        data={lista}
                        keyExtractor={(item) => item.id}
                        contentContainerStyle={styles.listaContenido}
                        showsVerticalScrollIndicator={false}
                        ListEmptyComponent={
                            <View style={styles.vacioCard}>
                                <Text style={styles.vacioTitulo}>No hay usuarios todavía</Text>
                                <Text style={styles.vacioSub}>Toca el botón + para agregar el primero</Text>
                            </View>
                        }
                        renderItem={({ item }) => (
                            <Tarjeta
                                datos={[
                                    ['Nombre', item.nombre],
                                    ['Correo', item.correo],
                                    ['Edad', item.edad],
                                ]}
                                onEdit={() => abrirEditar(item)}
                                onDelete={() => eliminar(item.id)}
                            />
                        )}
                    />
                </View>

                <Pressable style={styles.btnFlotante} onPress={abrirNuevo}>
                    <Text style={styles.textoFlotante}>+</Text>
                </Pressable>

                <Modal
                    visible={formVisible}
                    animationType="slide"
                    onRequestClose={() => setFormVisible(false)}
                >
                    <View style={styles.contenedor}>
                        <View style={styles.header}>
                            <View>
                                <Text style={styles.titulo}>
                                    {editandoId ? 'Editar Usuario' : 'Nuevo Usuario'}
                                </Text>
                                <Text style={styles.subtitulo}>Completa los datos básicos</Text>
                            </View>
                            <Pressable style={styles.btnCerrar} onPress={() => setFormVisible(false)}>
                                <Text style={styles.textoCerrar}>✕</Text>
                            </Pressable>
                        </View>

                        <View style={styles.formWrapper}>
                            <View style={styles.formCard}>
                                <View style={styles.campo}>
                                    <Text style={styles.label}>Nombre</Text>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Ej. Laura Gómez"
                                        placeholderTextColor="#9A9084"
                                        value={nombre}
                                        onChangeText={setNombre}
                                    />
                                </View>

                                <View style={styles.campo}>
                                    <Text style={styles.label}>Edad</Text>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Ej. 21"
                                        placeholderTextColor="#9A9084"
                                        keyboardType="numeric"
                                        value={edad}
                                        onChangeText={setEdad}
                                    />
                                </View>

                                <View style={styles.campo}>
                                    <Text style={styles.label}>Correo</Text>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="correo@ejemplo.com"
                                        placeholderTextColor="#9A9084"
                                        keyboardType="email-address"
                                        autoCapitalize="none"
                                        value={correo}
                                        onChangeText={setCorreo}
                                    />
                                </View>

                                <Pressable style={styles.btnGuardar} onPress={guardar}>
                                    <Text style={styles.textoGuardar}>
                                        {editandoId ? 'ACTUALIZAR DATOS' : 'GUARDAR DATOS'}
                                    </Text>
                                </Pressable>
                            </View>
                        </View>
                    </View>
                </Modal>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        backgroundColor: '#EDE6DB',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        minHeight: 84,
        paddingHorizontal: 22,
        paddingVertical: 14,
        backgroundColor: '#F6F1E9',
        borderBottomWidth: 1,
        borderBottomColor: '#DCD2C3',
    },
    titulo: {
        fontSize: 23,
        fontWeight: '700',
        color: '#231F1D',
    },
    subtitulo: {
        fontSize: 13,
        color: '#6E655B',
        marginTop: 2,
    },
    btnCerrar: {
        width: 38,
        height: 38,
        borderRadius: 19,
        backgroundColor: '#E5DDD0',
        borderWidth: 1,
        borderColor: '#D4C9B8',
        justifyContent: 'center',
        alignItems: 'center',
    },
    textoCerrar: {
        fontSize: 16,
        fontWeight: '700',
        color: '#231F1D',
    },
    lista: {
        flex: 1,
        paddingHorizontal: 16,
    },
    listaContenido: {
        paddingTop: 16,
        paddingBottom: 100,
        gap: 12,
    },
    vacioCard: {
        marginTop: 40,
        padding: 24,
        borderRadius: 16,
        backgroundColor: '#F6F1E9',
        borderWidth: 1,
        borderColor: '#DCD2C3',
        alignItems: 'center',
    },
    vacioTitulo: {
        fontSize: 16,
        fontWeight: '700',
        color: '#231F1D',
    },
    vacioSub: {
        fontSize: 13,
        color: '#6E655B',
        marginTop: 4,
    },
    btnFlotante: {
        position: 'absolute',
        bottom: 24,
        right: 24,
        width: 58,
        height: 58,
        borderRadius: 29,
        backgroundColor: '#C85A32',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 4,
        shadowColor: '#231F1D',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
    },
    textoFlotante: {
        fontSize: 30,
        fontWeight: '700',
        color: '#FFFDF9',
        lineHeight: 32,
    },
    formWrapper: {
        flex: 1,
        padding: 18,
    },
    formCard: {
        backgroundColor: '#FFFDF9',
        borderRadius: 18,
        padding: 20,
        borderWidth: 1,
        borderColor: '#DCD2C3',
        elevation: 2,
        shadowColor: '#231F1D',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
    },
    campo: {
        marginBottom: 16,
    },
    label: {
        fontSize: 14,
        fontWeight: '700',
        color: '#231F1D',
        marginBottom: 6,
    },
    input: {
        height: 48,
        borderWidth: 1,
        borderColor: '#CFC5B4',
        backgroundColor: '#F8F4EC',
        color: '#231F1D',
        borderRadius: 12,
        paddingHorizontal: 14,
        fontSize: 15,
    },
    btnGuardar: {
        marginTop: 12,
        height: 50,
        borderRadius: 12,
        backgroundColor: '#4A7C59',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 2,
        shadowColor: '#231F1D',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
    },
    textoGuardar: {
        fontSize: 15,
        fontWeight: '700',
        color: '#FFFDF9',
        letterSpacing: 0.6,
    },
});