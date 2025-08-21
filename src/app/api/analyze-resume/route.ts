import { NextRequest, NextResponse } from 'next/server';
import { aiService } from '@/lib/ai';

export async function POST(request: NextRequest) {
  try {
    const { resume, jobPosting } = await request.json();

    if (!resume) {
      return NextResponse.json(
        { error: 'Currículo é obrigatório' },
        { status: 400 }
      );
    }

    // Verificar se IA está disponível (incluindo modo demo)
    const isAvailable = await aiService.isAvailable();
    if (!isAvailable) {
      return NextResponse.json(
        { error: 'Serviço de IA não está disponível.' },
        { status: 503 }
      );
    }

    const analysis = await aiService.analyzeResume(resume, jobPosting);

    return NextResponse.json({
      success: true,
      data: analysis,
    });
  } catch (error) {
    console.error('Erro ao analisar currículo:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Erro ao analisar currículo' },
      { status: 500 }
    );
  }
}
