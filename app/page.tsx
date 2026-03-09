"use client";

import { useState } from "react";
import { Upload, CircleNotch } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { toast } from "sonner";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile && selectedFile.type === "application/pdf") {
      setFile(selectedFile);
    } else {
      setFile(null);
      if (selectedFile) alert("Por favor, selecciona un archivo PDF.");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setIsLoading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        const result = await response.json();
        toast.success(result.message || "¡Archivo procesado con éxito!");
        setFile(null);
      } else {
        const errorData = await response.json();
        throw new Error(errorData.error || "Error al enviar el archivo");
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error(error instanceof Error ? error.message : "Error desconocido");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4 text-foreground">
      <Card className="w-full max-w-md border-zinc-800 bg-zinc-950">
        <CardHeader>
          <CardTitle className="text-xl">Guardar Documento</CardTitle>
          <CardDescription className="text-zinc-400">
            Sube un PDF para guardarlo en Minio y registrarlo en Postgres.
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4 pb-4">
            <div className="space-y-2">
              <Label htmlFor="pdf-upload">Documento PDF</Label>
              <Input
                id="pdf-upload"
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="cursor-pointer border-zinc-800 bg-zinc-900"
                required
                disabled={isLoading}
              />
            </div>

            {file && (
              <div className="text-muted-foreground">
                Seleccionado: <span className="font-medium text-foreground">{file.name}</span>
              </div>
            )}
          </CardContent>
          <CardFooter className="flex flex-col gap-2">
            <Button type="submit" className={"w-full"} disabled={!file || isLoading}>
              {isLoading ? (
                <CircleNotch size={16} className=" animate-spin" />
              ) : (
                <Upload size={16} />
              )}
              {isLoading ? "Procesando..." : "Guardar Archivo"}
            </Button>
            <Link href="/archivos" className="w-full text-center py-2 text-sm text-zinc-500 hover:text-zinc-300 transition-colors">
              Ver listado de archivos
            </Link>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
