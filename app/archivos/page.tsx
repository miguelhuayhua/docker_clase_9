import { prisma } from "@/lib/prisma";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FileText, ArrowLeft, ArrowSquareOut } from "@phosphor-icons/react/dist/ssr";

export default async function ArchivosPage() {
    const archivos = await prisma.file.findMany({
        orderBy: {
            creado_en: "desc",
        },
    });

    return (
        <div className="flex min-h-screen items-center justify-center bg-background p-6 text-foreground">
            <div className="w-full max-w-5xl space-y-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 px-2">
                    <div className="space-y-1">
                        <h1 className="text-3xl font-bold tracking-tight">Documentos Procesados</h1>
                        <p className="text-zinc-500 text-sm font-medium">Administra y visualiza los archivos procesados por la IA.</p>
                    </div>
                    <Link href="/">
                        <Button variant="outline" className="border-zinc-800 hover:bg-zinc-900 gap-2 h-10 px-4">
                            <ArrowLeft size={16} />
                            Cargar Nuevo
                        </Button>
                    </Link>
                </div>

                <div className="rounded-xl border border-zinc-800 bg-zinc-950/40 backdrop-blur-md overflow-hidden shadow-2xl">
                    <Table>
                        <TableHeader className="bg-zinc-900/40 border-b border-zinc-800">
                            <TableRow className="border-zinc-800 hover:bg-transparent">
                                <TableHead className="py-5 px-6 text-zinc-300 font-bold uppercase tracking-wider text-xs w-[240px]">Archivo</TableHead>
                                <TableHead className="py-5 px-6 text-zinc-300 font-bold uppercase tracking-wider text-xs">Análisis de IA</TableHead>
                                <TableHead className="py-5 px-6 text-zinc-300 font-bold uppercase tracking-wider text-xs w-[140px]">Fecha</TableHead>
                                <TableHead className="py-5 px-6 text-zinc-300 font-bold uppercase tracking-wider text-xs text-right w-[100px]">Enlace</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {archivos.length === 0 ? (
                                <TableRow className="hover:bg-transparent border-none">
                                    <TableCell colSpan={4} className="h-80 text-center">
                                        <div className="flex flex-col items-center justify-center gap-4 text-zinc-600">
                                            <div className="p-6 rounded-full bg-zinc-900/50">
                                                <FileText size={64} weight="thin" />
                                            </div>
                                            <div className="space-y-1">
                                                <p className="text-lg font-medium text-zinc-400">Aún no hay documentos</p>
                                                <p className="text-xs">Los documentos procesados aparecerán aquí automáticamente.</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ) : (
                                archivos.map((archivo) => (
                                    <TableRow key={archivo.id} className="border-zinc-800/50 hover:bg-zinc-900/30 transition-all duration-300 group">
                                        <TableCell className="py-5 px-6 font-medium">
                                            <div className="flex items-center gap-4">
                                                <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 group-hover:bg-zinc-800 group-hover:border-zinc-700 transition-all duration-300">
                                                    <FileText size={22} className="text-zinc-400 group-hover:text-white" />
                                                </div>
                                                <div className="flex flex-col min-w-0">
                                                    <span className="truncate text-sm font-semibold text-zinc-100 group-hover:text-white transition-colors" title={archivo.nombre}>
                                                        {archivo.nombre}
                                                    </span>
                                                    <span className="text-[10px] text-zinc-600 uppercase tracking-tight">PDF Document</span>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell className="py-5 px-6">
                                            <p className="text-zinc-400 text-sm line-clamp-2 leading-relaxed italic" title={archivo.descripcion}>
                                                "{archivo.descripcion}"
                                            </p>
                                        </TableCell>
                                        <TableCell className="py-5 px-6 text-zinc-500 text-sm whitespace-nowrap">
                                            {new Date(archivo.creado_en).toLocaleDateString(undefined, {
                                                day: '2-digit',
                                                month: 'short',
                                                year: 'numeric'
                                            })}
                                        </TableCell>
                                        <TableCell className="py-5 px-6 text-right">
                                            <a href={archivo.ruta} target="_blank" rel="noopener noreferrer">
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="text-zinc-500 hover:text-white hover:bg-zinc-800 h-10 w-10 rounded-full border border-transparent hover:border-zinc-700 transition-all duration-300"
                                                >
                                                    <ArrowSquareOut size={20} />
                                                </Button>
                                            </a>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </div>
                <div className="flex justify-center">
                    <div className="px-4 py-1.5 rounded-full border border-zinc-800 bg-zinc-950 text-[10px] text-zinc-500 font-bold uppercase tracking-[0.2em]">
                        Sincronizado con Postgres & Drive
                    </div>
                </div>
            </div>
        </div>
    );
}
