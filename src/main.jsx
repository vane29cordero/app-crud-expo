import { useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import ModalClientes from "../components/clientes";
import ModalUsuarios from "../components/usuarios";

// Cambia aquí la foto de portada cuando quieras
const PORTADA = require("../assets/menu-restaurante-vintage_23-2147491098.avif");

export default function PanelPrincipal() {
    // Controla qué modal está abierto y qué pestaña está activa
    const [mostrarClientes, setMostrarClientes] = useState(false);
    const [mostrarUsuarios, setMostrarUsuarios] = useState(false);
    const [pestana, setPestana] = useState("inicio");

    // Vuelve a la vista principal y cierra modales
    const irInicio = () => {
        setPestana("inicio");
        setMostrarClientes(false);
        setMostrarUsuarios(false);
    };

    // Abre el módulo de clientes
    const abrirClientes = () => {
        setPestana("clientes");
        setMostrarClientes(true);
    };

    // Abre el módulo de usuarios
    const abrirUsuarios = () => {
        setPestana("usuarios");
        setMostrarUsuarios(true);
    };

    return (
        <View style={styles.pantalla}>
            <StatusBar style="dark" />

            {/* Encabezado con foto de portada */}
            <View style={styles.encabezado}>
                <Image source={PORTADA} style={styles.fotoPortada} />
                <View style={styles.encabezadoTexto}>
                    <Text style={styles.titulo}>Panel principal</Text>
                    <Text style={styles.subtitulo}>Gestión de módulos y registros</Text>
                </View>
            </View>

            {/* Barra de navegación */}
            <View style={styles.nav}>
                <Pressable
                    onPress={irInicio}
                    style={({ pressed }) => [
                        styles.navBoton,
                        pestana === "inicio" && styles.navActivo,
                        pressed && styles.presionado,
                    ]}
                >
                    <Text style={[styles.navTexto, pestana === "inicio" && styles.navTextoActivo]}>
                        Inicio
                    </Text>
                </Pressable>

                <Pressable
                    onPress={abrirClientes}
                    style={({ pressed }) => [
                        styles.navBoton,
                        pestana === "clientes" && styles.navActivo,
                        pressed && styles.presionado,
                    ]}
                >
                    <Text style={[styles.navTexto, pestana === "clientes" && styles.navTextoActivo]}>
                        Clientes
                    </Text>
                </Pressable>

                <Pressable
                    onPress={abrirUsuarios}
                    style={({ pressed }) => [
                        styles.navBoton,
                        pestana === "usuarios" && styles.navActivo,
                        pressed && styles.presionado,
                    ]}
                >
                    <Text style={[styles.navTexto, pestana === "usuarios" && styles.navTextoActivo]}>
                        Usuarios
                    </Text>
                </Pressable>
            </View>

            {/* Tarjetas: solo tocarlas abre su sección */}
            <View style={styles.tarjetas}>
                <Pressable
                    style={({ pressed }) => [styles.tarjeta, pressed && styles.presionado]}
                    onPress={abrirClientes}
                >
                    <Text style={styles.tarjetaTitulo}>Clientes</Text>
                    <Text style={styles.tarjetaTexto}>Lista y registro de clientes</Text>
                </Pressable>

                <Pressable
                    style={({ pressed }) => [styles.tarjeta, pressed && styles.presionado]}
                    onPress={abrirUsuarios}
                >
                    <Text style={styles.tarjetaTitulo}>Usuarios</Text>
                    <Text style={styles.tarjetaTexto}>Cuentas y permisos</Text>
                </Pressable>
            </View>

            <ModalClientes visible={mostrarClientes} onClose={irInicio} />
            <ModalUsuarios visible={mostrarUsuarios} onClose={irInicio} />
        </View>
    );
}

const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
        backgroundColor: "#EDE6DB",
    },
    encabezado: {
        flexDirection: "row",
        alignItems: "center",
        padding: 18,
        backgroundColor: "#F6F1E9",
        borderBottomWidth: 1,
        borderBottomColor: "#DCD2C3",
    },
    encabezadoTexto: {
        marginLeft: 14,
        flex: 1,
    },
    fotoPortada: {
        width: 60,
        height: 60,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: "#DCD2C3",
        backgroundColor: "#E5DDD0",
    },
    titulo: {
        fontSize: 22,
        fontWeight: "700",
        color: "#231F1D",
    },
    subtitulo: {
        fontSize: 13,
        color: "#6E655B",
        marginTop: 2,
    },
    nav: {
        flexDirection: "row",
        marginHorizontal: 16,
        marginTop: 14,
        padding: 4,
        borderRadius: 12,
        backgroundColor: "#F6F1E9",
        borderWidth: 1,
        borderColor: "#DCD2C3",
        gap: 6,
    },
    navBoton: {
        flex: 1,
        paddingVertical: 10,
        borderRadius: 9,
        alignItems: "center",
    },
    navActivo: {
        backgroundColor: "#4A7C59",
    },
    navTexto: {
        fontSize: 14,
        fontWeight: "600",
        color: "#5C544B",
    },
    navTextoActivo: {
        color: "#FFFDF9",
        fontWeight: "700",
    },
    tarjetas: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        padding: 16,
        gap: 14,
    },
    tarjeta: {
        flex: 1,
        minHeight: 170,
        backgroundColor: "#FFFDF9",
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "#DCD2C3",
        borderBottomWidth: 4,
        borderBottomColor: "#C85A32",
        padding: 16,
        justifyContent: "center",
        gap: 6,
        elevation: 2,
        shadowColor: "#231F1D",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 5,
    },
    tarjetaTitulo: {
        fontSize: 20,
        fontWeight: "700",
        color: "#231F1D",
    },
    tarjetaTexto: {
        fontSize: 14,
        color: "#6E655B",
        lineHeight: 19,
    },
    presionado: {
        opacity: 0.85,
        transform: [{ scale: 0.99 }],
    },
});