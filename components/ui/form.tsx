"use client"

import * as React from "react"
import { FormProvider, useFormContext, Controller } from "react-hook-form"

export function Form({ children, ...props }: React.ComponentProps<typeof FormProvider>) {
  return <FormProvider {...props}>{children}</FormProvider>
}

export function FormField({ name, render, ...props }: any) {
  const { control } = useFormContext()
  return <Controller name={name} control={control} render={render} {...props} />
}

export function FormItem({ children }: { children: React.ReactNode }) {
  return <div className="space-y-2">{children}</div>
}

export function FormLabel({ children, className }: any) {
  return <label className={className}>{children}</label>
}

export function FormControl({ children }: { children: React.ReactNode }) {
  return <div>{children}</div>
}

export function FormMessage({ children, className }: any) {
  return <p className={className}>{children}</p>
}

export function FormDescription({ children, className }: any) {
  return <p className={className}>{children}</p>
}
