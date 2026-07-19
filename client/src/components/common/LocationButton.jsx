import React from 'react'
import { Link } from 'react-router-dom'
import {
  MapPin,
} from "lucide-react";

export default function LocationButton({text='Use Location' , onClick,}) {
  return (
    <button onClick={onClick} className="flex items-center gap-2 rounded-full bg-green-50 px-3 py-2 text-sm font-medium text-green-700 transition-colors hover:bg-green-100">
            <span><MapPin size={18} /></span>
            <span>{text}</span>
          </button>
  )
}
