import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { auth, db } from '../firebase';
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword,
  signOut,
  User as FirebaseUser 
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

type Role = 'CLIENTE' | 'COMERCIO' | 'EMPLEADO' | 'admin_general' | null;

interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: Role;
}

interface AuthContextType {
  user: UserProfile | null;
  loading: boolean;
  loginMock: (role: Role) => Promise<void>;
  loginReal: (email: string, pass: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  // Monitor auth state
  useEffect(() => {
    // We check if API key is valid to prevent crashes if firebase isn't set up yet.
    if (!auth.app.options.apiKey || auth.app.options.apiKey === "API_KEY_AQUI") {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser: FirebaseUser | null) => {
      if (firebaseUser) {
        // Fetch user details from Firestore
        const userRef = doc(db, 'usuarios', firebaseUser.uid);
        const userDoc = await getDoc(userRef);
        
        if (userDoc.exists()) {
          const data = userDoc.data();
          setUser({
            id: firebaseUser.uid,
            name: data.nombre || 'Usuario',
            email: firebaseUser.email || '',
            role: (data.rol_global ? data.rol_global.toUpperCase() : 'CLIENTE') as Role,
          });
        } else {
          // If not in firestore, create standard client record
          await setDoc(userRef, {
            nombre: firebaseUser.displayName || 'Nuevo Usuario',
            email: firebaseUser.email || '',
            rol_global: 'cliente',
            created_at: new Date()
          });
          setUser({
            id: firebaseUser.uid,
            name: firebaseUser.displayName || 'Nuevo Usuario',
            email: firebaseUser.email || '',
            role: 'CLIENTE',
          });
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const loginMock = async (role: Role) => {
    // Simulated login for local/offline testing
    setUser({
      id: role === 'CLIENTE' ? 'cliente_user_id' : role === 'COMERCIO' ? 'comercio_user_id' : 'empleado_user_id',
      name: role === 'CLIENTE' ? 'Usuario Cliente' : role === 'COMERCIO' ? 'Dueño de Comercio' : 'Julian Vance',
      email: `${role?.toLowerCase()}@test.com`,
      role,
    });
  };

  const loginReal = async (email: string, pass: string) => {
    if (!auth.app.options.apiKey || auth.app.options.apiKey === "API_KEY_AQUI") {
      throw new Error("Por favor, configura las credenciales reales de Firebase en 'src/firebase.ts' para usar el inicio de sesión real.");
    }
    await signInWithEmailAndPassword(auth, email, pass);
  };

  const logout = async () => {
    if (auth.app.options.apiKey && auth.app.options.apiKey !== "API_KEY_AQUI") {
      await signOut(auth);
    } else {
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, loginMock, loginReal, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
