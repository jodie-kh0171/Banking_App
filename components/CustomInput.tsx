"use client"

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "./ui/form"
import { Input } from "./ui/input"
import { useFormContext } from "react-hook-form"

interface CustomInputProps {
  name: string
  label: string
  placeholder: string
}

const CustomInput = ({ name, label, placeholder }: CustomInputProps) => {
  const { control } = useFormContext();

  return (
    <FormField
      control={control}
      name={name as any}
      render={({ field }) => (
        <FormItem>
          <FormLabel className="form-label">{label}</FormLabel>
          <FormControl>
            <Input
              placeholder={placeholder}
              className="input-class"
              type={name === "password" ? "password" : "text"}
              {...field}
            />
          </FormControl>
          <FormMessage className="form-message mt-2" />
        </FormItem>
      )}
    />
  )
}

export default CustomInput
