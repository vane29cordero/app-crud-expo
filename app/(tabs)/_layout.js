import { Tabs } from "expo-router";
import { IconProducts, IconCategory, IconCountries, IconHome, IconUsers } from "../../components/icon";



export default function TabsLayout() {
    return (
        <Tabs>
            <Tabs.Screen
                name="index"
                options={{
                    title: "Inicio",
                    tabBarIcon: () => (
                        <IconHome/>
                    )
                }}
            />

            <Tabs.Screen
                name="users"
                options={{
                    title: "Usuarios",
                    tabBarIcon: () => (
                        <IconUsers/>
                    )
                }}
            />

            <Tabs.Screen
                name="category"
                options={{
                    title: "Categorias",
                    tabBarIcon: () => (
                        <IconCategory/> 
                    )
                }}
            />
            <Tabs.Screen
                name="countries"
                options={{
                    title: "Paises",
                    tabBarIcon: () => (
                        <IconCountries/>
                    )
                }}
            />

            <Tabs.Screen
                name="products"
                options={{
                    title: "carrito",
                    tabBarIcon: () => (
                        <IconProducts/>
                    )
                }}
            />
        </Tabs>
    )
}