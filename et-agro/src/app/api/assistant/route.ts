import { NextRequest, NextResponse } from 'next/server'

// Placeholder: simple rule-based responses in Amharic
export async function POST(req: NextRequest) {
  const { q } = await req.json()
  const text: string = typeof q === 'string' ? q : ''

  let answer = 'እባክዎን ጥያቄዎን በግልጽ ቃላት ይጠይቁ።';
  const lower = text.toLowerCase();
  if (lower.includes('የበሽታ')) {
    answer = 'በተክሉ ላይ ነጭ ቅመም ካለ የፈንገስ በሽታ ሊሆን ይችላል። ኮፐር ያለው ፈንገስ መድሀኒት ይፈልጉ እና ቅጠሎችን በመካፈል እንጠብቅ።';
  } else if (lower.includes('አፈር') || lower.includes('soil')) {
    answer = 'ሎም አፈር ለብዙ ዘር ይሻላል። ኮምፖስት መጨመር የእርጥበትን መያዣ ያሻሽላል።';
  } else if (lower.includes('አየር') || lower.includes('weather')) {
    answer = 'የአካባቢዎ አየር ሁኔታን ለማወቅ የአየር ገጽን ይመልከቱ። የዛሬ ሙቀት እና ንፋስ ይታያል።';
  } else if (lower.includes('ገበያ') || lower.includes('sell') || lower.includes('ዋጋ')) {
    answer = 'የምርት መግለጫ፣ ዋጋ እና ስልክ ቁጥር ይሙሉ እና መለጠፍ ይምረጡ። ገዢዎች በቀጥታ ሊደውሉ ይችላሉ።';
  }

  return NextResponse.json({ answer })
}
