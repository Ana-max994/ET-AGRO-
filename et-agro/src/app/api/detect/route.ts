import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const form = await req.formData()
  const image = form.get('image')

  if (!image) {
    return NextResponse.json({ error: 'No image provided' }, { status: 400 })
  }

  // Placeholder: simple rule-based message in Amharic with sample meds
  const message = 'ምስሉን ተመልክተን የተክሉ ቅጠል ላይ ነጭ ነጠብጣቦች ይታያሉ። ይህ የፈንገስ በሽታ (Powdery Mildew) ምልክት ሊሆን ይችላል። መፍትሔ: ሞራካዚት ወይም ኮፐር ያለው ፈንገስ አስወግድ መድሀኒት በመመርመር መጠቀም፣ ተክሎች መርበብ እንዳይሆን ማካፈል፣ የተያዙ ቅጠሎችን ማስወገድ።'

  return NextResponse.json({ message })
}
