import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
    try {
        const data = await req.json();
        const { nombre, ruta, descripcion } = data;

        console.log("Recibiendo datos de n8n para guardar:", { nombre, ruta, descripcion });

        if (!nombre || !ruta) {
            return NextResponse.json({ error: "Faltan datos obligatorios (nombre o ruta)" }, { status: 400 });
        }

        // Guardar metadatos en Postgres con Prisma
        const newFile = await prisma.file.create({
            data: {
                nombre: nombre,
                ruta: ruta,
                descripcion: descripcion || "Sin descripción",
            },
        });

        return NextResponse.json({
            message: "Metadata guardada con éxito tras proceso n8n",
            data: newFile
        }, { status: 200 });

    } catch (error) {
        console.error("Error en el save endpoint:", error);
        return NextResponse.json({ error: "Error interno del servidor en save" }, { status: 500 });
    }
}
