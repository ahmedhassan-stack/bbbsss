'use client'
import { createContext, useContext, useState, ReactNode } from 'react'

interface MenuContextType { isOpen: boolean; toggle: () => void; close: () => void }
const MenuContext = createContext<MenuContextType>({ isOpen: false, toggle: () => {}, close: () => {} })

export function MenuProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <MenuContext.Provider value={{ isOpen, toggle: () => setIsOpen(p => !p), close: () => setIsOpen(false) }}>
      {children}
    </MenuContext.Provider>
  )
}
export const useMenu = () => useContext(MenuContext)
