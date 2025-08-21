import { NextRequest, NextResponse } from 'next/server';
import { aiService } from '@/lib/ai';

export async function POST(request: NextRequest) {
  try {
    const { jobDescription } = await request.json();

    if (!jobDescription) {
      return NextResponse.json(
        { error: 'Descrição da vaga é obrigatória' },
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

    const jobPosting = await aiService.analyzeJobPosting(jobDescription);

    return NextResponse.json({
      success: true,
      data: jobPosting,
    });
  } catch (error) {
    console.error('Erro ao analisar vaga:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Erro ao analisar vaga' },
      { status: 500 }
    );
  }
}
