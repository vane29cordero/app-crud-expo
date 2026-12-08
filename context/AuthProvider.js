

// Creación del context
const AuthContext = createContext(null)

// Constante para obtener la sesión
const [IsSession, setIsSession] = useState(null)

// Función para obtener los datos del asyncStorage
const IsSessionData = async () => {
    try {
        const token = await AsyncStorage.getItem('@tokeUser')
        if (token) {

            
            setIsSession(token)
        }
    } catch (error) {
        console.error(error)
    }
}

useEffect(() => {
    IsSessionData()
}, [])

