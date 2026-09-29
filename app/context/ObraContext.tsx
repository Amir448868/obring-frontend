import { createContext, ReactNode, useContext, useState } from "react";

interface Obra {
    id: number
    rol: string,
    nombre: string,
    ubicacion: string,
}

interface ObraContextData {
    obras: Obra[];
    currentObra: Obra | null;
    isLoading: boolean;
    error: string | null;
    fetchObras: () => Promise<void>;
    setCurrentObra: (obra: Obra) => void;
  }

const ObraContext = createContext<ObraContextData | undefined>(undefined);

export const ObraProvider = ({ children }: { children: ReactNode }) => {



  const [obras, setObras] = useState<[]>([]);
  const [currentObra, setCurrentObra] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);


  return (
    <ObraContext.Provider value={{
      obras,
      currentObra,
      isLoading,
      error,
      fetchObras: async () => {},
      setCurrentObra: () => {},
    }}>
      {children}
    </ObraContext.Provider>
  );
};

export const useObra = () => {
  const context = useContext(ObraContext);
  if (!context) {
    throw new Error('useCareer debe ser usado dentro de un CareerProvider');
  }
  return context;
};