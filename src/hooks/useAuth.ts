import { create } from "zustand";
import { persist } from "zustand/middleware";

interface State 
{
    username: string;
    email: string;
    accessToken: string;
    setUserName:(novoNome: string) => void;
    setEmail:(novoEmail: string) => void;
    setAccessToken:(novoAccessToken: string) => void;
    logout: () => void;
}

export const useAuth = create<State>()
(
    persist(
        (set) => ({
                    username: "",
                    email: "",
                    accessToken: "",
                    setUserName: (novoNome) => set((state) => ({ ...state, username: novoNome })),
                    setEmail: (novoEmail) => set((state) => ({ ...state, email: novoEmail })),
                    setAccessToken: (novoAccessToken) => set((state) => ({ ...state, accessToken: novoAccessToken })),
                    logout: () => set(() => ({username: "", email: "", accessToken: ""}))
                }),
                {
                    name: "@useAuth"
                }
    )
);