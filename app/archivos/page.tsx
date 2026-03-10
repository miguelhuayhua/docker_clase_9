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

export const dynamic = "force-dynamic";

export default async function ArchivosPage() {
    const archivos = await prisma.file.findMany({
        orderBy: {
            creado_en: "desc",
        },
    });

    return (
        <div className="flex min-h-screen justify-center bg-black py-12 px-4 text-zinc-100">
            <div className="w-full max-w-5xl space-y-8">
                <div className="flex items-center justify-between px-2">
                    <h1 className="text-xl font-medium tracking-tight">Documentos</h1>
                    <Link href="/">
                        <Button variant="ghost" className="hover:bg-zinc-900 gap-2 text-zinc-400 hover:text-white rounded-none">
                            <ArrowLeft size={16} />
                            Volver
                        </Button>
                    </Link>
                </div>

                <div className="bg-transparent">
                    <Table className="border-collapse">
                        <TableHeader className="border-b border-zinc-800">
                            <TableRow className="border-none hover:bg-transparent">
                                <TableHead className="py-3 px-2 text-zinc-500 font-normal text-xs uppercase tracking-widest w-[300px]">Nombre de archivo</TableHead>
                                <TableHead className="py-3 px-2 text-zinc-500 font-normal text-xs uppercase tracking-widest">Descripción IA</TableHead>
                                <TableHead className="py-3 px-2 text-zinc-500 font-normal text-xs uppercase tracking-widest w-[100px] text-right">Ver</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {archivos.length === 0 ? (
                                <TableRow className="border-none">
                                    <TableCell colSpan={3} className="h-40 text-center text-zinc-600 text-sm italic">
                                        No hay registros disponibles
                                    </TableCell>
                                </TableRow>
                            ) : (
                                archivos.map((archivo) => (
                                    <TableRow key={archivo.id} className="border-b border-zinc-900 hover:bg-zinc-950/50 transition-none group">
                                        <TableCell className="py-4 px-2">
                                            <div className="flex items-center gap-3">
                                                <FileText size={18} className="text-zinc-600" />
                                                <span className="text-sm truncate max-w-[250px] font-light">
                                                    {archivo.nombre}
                                                </span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="py-4 px-2">
                                            <p className="text-zinc-500 text-sm font-light leading-relaxed">
                                                {archivo.descripcion}
                                            </p>
                                        </TableCell>
                                        <TableCell className="py-4 px-2 text-right">
                                            <a href={archivo.ruta} target="_blank" rel="noopener noreferrer">
                                                <ArrowSquareOut size={18} className="inline text-zinc-700 hover:text-white transition-colors cursor-pointer" />
                                            </a>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </div>
            </div>
        </div>
    );
}
