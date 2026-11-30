import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { get } from "../../base/utils/utils";
import { useAuth } from "./AuthContext";

interface CentroDeCosto {
  id: number;
  descripcion: string;
  organizacionId: number;
  responsableId: number;
}

interface User {
  id: number;
}

interface UserContextData {
  obras: CentroDeCosto[];
  currentObra: CentroDeCosto;
  isLoading: boolean;
  error: string | null;
  fetchObras: () => Promise<void>;
  setCurrentObra: (obra: CentroDeCosto) => void;
}

const UserContext = createContext<UserContextData | undefined>(undefined);

const CURRENT_OBRA_KEY = "currentObra";

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [obras, setObras] = useState<CentroDeCosto[]>([]);
  const { isAuthenticated } = useAuth();

  const [currentObra, setCurrentObraState] = useState<CentroDeCosto>({
    id: 0,
    descripcion: "",
    organizacionId: 0,
    responsableId: 0,
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const {user} = useAuth();

  const fetchCentroDeCostos = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = (await get("/centro-de-costos")) as any;
      const obrasResponse = response.data as CentroDeCosto[];

      setObras(obrasResponse);

      // Intentar recuperar la obra seleccionada
      const savedObra = await AsyncStorage.getItem(CURRENT_OBRA_KEY);

      if (savedObra) {
        const obraGuardada = JSON.parse(savedObra) as CentroDeCosto;

        // Verificamos que siga existiendo
        const obraExiste = obrasResponse.find(
          (obra) => obra.id === obraGuardada.id
        );

        if (obraExiste) {
          setCurrentObraState(obraExiste);
          return;
        }
      }

      // Si no hay obra guardada, usamos la primera
      if (obrasResponse.length > 0) {
        setCurrentObraState(obrasResponse[0]);
        await AsyncStorage.setItem(
          CURRENT_OBRA_KEY,
          JSON.stringify(obrasResponse[0])
        );
      }
    } catch (err) {
      console.error(err);
      setError("Failed to fetch obras");
    } finally {
      setIsLoading(false);
    }
  };

  const setCurrentObra = async (obra: CentroDeCosto) => {
    setCurrentObraState(obra);

    await AsyncStorage.setItem(
      CURRENT_OBRA_KEY,
      JSON.stringify(obra)
    );
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchCentroDeCostos();
    }
  }, [isAuthenticated]);

  return (
    <UserContext.Provider
      value={{
        obras,
        currentObra,
        isLoading,
        error,
        fetchObras: fetchCentroDeCostos,
        setCurrentObra,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error("no hay context");
  }

  return context;
};