import { createContext, useContext, useEffect, useState } from "react";
const AuthContext = createContext();

export function AuthProvider({children}){
    const [user , setUser] = useState(()=>{
        const savedUser = localStorage.getItem("grovora-user")
        return savedUser ? JSON.parse(savedUser) :null ;
    });
    useEffect(()=> {
        if(user){
            localStorage.setItem("grovora-user" , JSON.stringify(user)) ;

        }else{
            localStorage.removeItem("grovora-user");

        }
    } , [user]);
    const login = (userData) =>{
        setUser(userData)
    }

    const logout =()=>{
        setUser(null);
    }
    const isAuthenticated = !!user ;
    return (
        <AuthContext.Provider
            value={{
                user ,
                login ,
                logout ,
                isAuthenticated,
            }}
            >{children}</AuthContext.Provider>
    )

}
export function useAuth() {
  return useContext(AuthContext);
}