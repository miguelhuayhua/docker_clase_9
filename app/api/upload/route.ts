import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();
        const file = formData.get("file") as File;
        console.log(file);
        if (!file) {
            return NextResponse.json({ error: "No se proporcionó ningún archivo" }, { status: 400 });
        }

        // El host debe estar disponible en las env
        const host = process.env.NEXT_PUBLIC_N8N_HOST || "localhost:5678";
        const mode = process.env.N8N_MODE === "prod" ? "webhook" : "webhook-test";
        const n8nWebhookUrl = `http://${host}/${mode}/bbced1c5-46fa-4f72-bcf0-849a0e13bd1b`;

        console.log(`Enviando archivo a n8n (${mode}):`, n8nWebhookUrl);

        const n8nFormData = new FormData();
        n8nFormData.append("file", file);

        const n8nResponse = await fetch(n8nWebhookUrl, {
            method: "POST",
            body: n8nFormData,
        });

        if (n8nResponse.ok) {
            const data = await n8nResponse.json();
            // Retornar directamente la data procesada por n8n para que el frontend la reciba
            return NextResponse.json(data, { status: 200 });
        } else {
            console.error("n8n regresó un error:", n8nResponse.status);
            const errorText = await n8nResponse.text();
            return NextResponse.json({ error: `n8n error: ${errorText}` }, { status: n8nResponse.status });
        }

    } catch (error) {
        console.error("Error al despachar a n8n:", error);
        return NextResponse.json({ error: "Error interno al contactar con n8n" }, { status: 500 });
    }
}
