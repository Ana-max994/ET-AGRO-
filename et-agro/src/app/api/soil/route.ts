import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const form = await req.formData()
  const image = form.get('image')

  if (!image) {
    return NextResponse.json({ error: 'No image provided' }, { status: 400 })
  }

  // Placeholder: heuristic soil suggestions
  const message = 'አፈሩ እንደሚታይ እርጥበት ያለው የሎም አፈር ነው ብለን እንገመታለን። ተመክሮ የሚሄዱ ተክሎች: ቡና፣ በርበሬ፣ ሱካር ካና፣ ስንዴ። እንዲሁም የናይትሮጅን እና ፎስፈረስ ማዳበሪያ በመጠነከር እንመክራለን።'

  return NextResponse.json({ message })
}
